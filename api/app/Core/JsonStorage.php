<?php
declare(strict_types=1);

namespace ONR\Core;

class JsonStorage
{
    private string $storageBasePath;
    private string $autoBackupsPath;
    private int $maxAutoBackups;

    private const ALLOWED_CATEGORIES = [
        'content',
        'seo',
        'users',
        'audit',
        'backups',
        'cache'
    ];

    public function __construct(string $storageBasePath, ?string $autoBackupsPath = null, int $maxAutoBackups = 50)
    {
        $realBase = realpath($storageBasePath);
        if ($realBase === false || !is_dir($realBase)) {
            throw new \RuntimeException("Storage base directory does not exist or is invalid: {$storageBasePath}");
        }
        $this->storageBasePath = $realBase;
        $this->autoBackupsPath = $autoBackupsPath ?? ($realBase . DIRECTORY_SEPARATOR . 'backups' . DIRECTORY_SEPARATOR . 'auto');
        $this->maxAutoBackups = $maxAutoBackups;

        if (!is_dir($this->autoBackupsPath)) {
            @mkdir($this->autoBackupsPath, 0750, true);
        }
    }

    /**
     * Resolves and verifies safety of target file path.
     * Prevents directory traversal and access outside designated storage directory.
     */
    public function resolvePath(string $category, string $collectionName): string
    {
        if (!in_array($category, self::ALLOWED_CATEGORIES, true)) {
            throw new \InvalidArgumentException("Invalid storage category: {$category}");
        }

        if (!preg_match('/^[a-z0-9_-]+$/i', $collectionName)) {
            throw new \InvalidArgumentException("Invalid collection name: {$collectionName}");
        }

        $dir = $this->storageBasePath . DIRECTORY_SEPARATOR . $category;
        if (!is_dir($dir)) {
            @mkdir($dir, 0750, true);
        }

        $target = $dir . DIRECTORY_SEPARATOR . $collectionName . '.json';

        // Additional directory traversal check
        $normalizedDir = realpath($dir);
        if ($normalizedDir === false || !str_starts_with($target, $normalizedDir)) {
            throw new \SecurityException("Potential path traversal attempt detected for: {$category}/{$collectionName}");
        }

        return $target;
    }

    /**
     * Read complete collection envelope.
     */
    public function readRaw(string $category, string $collectionName): array
    {
        $filePath = $this->resolvePath($category, $collectionName);

        if (!file_exists($filePath)) {
            return [
                '_schemaVersion' => '1.0.0',
                '_collection' => $collectionName,
                '_revision' => 0,
                '_lastModified' => gmdate('Y-m-d\TH:i:s\Z'),
                'data' => []
            ];
        }

        // Use stable permanent lock file for shared read
        $lockFile = $filePath . '.lock';
        $lockFp = fopen($lockFile, 'c+');
        if ($lockFp === false) {
            throw new \RuntimeException("Could not create lock handle for: {$filePath}");
        }

        if (!flock($lockFp, LOCK_SH)) {
            fclose($lockFp);
            throw new \RuntimeException("Could not acquire shared read lock for: {$filePath}");
        }

        try {
            return $this->parseFileDirect($filePath, $collectionName);
        } finally {
            flock($lockFp, LOCK_UN);
            fclose($lockFp);
        }
    }

    private function parseFileDirect(string $filePath, string $collectionName): array
    {
        $rawContent = file_get_contents($filePath);
        if ($rawContent === false || trim($rawContent) === '') {
            throw new \RuntimeException("Corrupted or empty JSON storage file: {$filePath}");
        }

        try {
            $decoded = json_decode($rawContent, true, 512, JSON_THROW_ON_ERROR);
        } catch (\JsonException $e) {
            throw new \RuntimeException("Malformed JSON detected in storage file: {$filePath}. Error: " . $e->getMessage());
        }

        if (!is_array($decoded) || !array_key_exists('data', $decoded)) {
            $decoded = [
                '_schemaVersion' => '1.0.0',
                '_collection' => $collectionName,
                '_revision' => 1,
                '_lastModified' => gmdate('Y-m-d\TH:i:s\Z'),
                'data' => $decoded
            ];
        }

        return $decoded;
    }

    /**
     * Read only the 'data' payload of a collection.
     */
    public function readData(string $category, string $collectionName)
    {
        $raw = $this->readRaw($category, $collectionName);
        return $raw['data'];
    }

    /**
     * Executes an entire read-modify-write operation under a single stable exclusive lock.
     * This guarantees parallel processes do not race between reading and atomic renaming.
     */
    public function withExclusiveLock(string $category, string $collectionName, callable $operation): array
    {
        $filePath = $this->resolvePath($category, $collectionName);
        $lockFile = $filePath . '.lock';

        $lockFp = fopen($lockFile, 'c+');
        if ($lockFp === false) {
            throw new \RuntimeException("Could not open stable lock file for: {$filePath}");
        }

        if (!flock($lockFp, LOCK_EX)) {
            fclose($lockFp);
            throw new \RuntimeException("Could not acquire stable exclusive lock for: {$filePath}");
        }

        try {
            // Read while holding lock
            $currentEnvelope = file_exists($filePath)
                ? $this->parseFileDirect($filePath, $collectionName)
                : [
                    '_schemaVersion' => '1.0.0',
                    '_collection' => $collectionName,
                    '_revision' => 0,
                    '_lastModified' => gmdate('Y-m-d\TH:i:s\Z'),
                    'data' => []
                ];

            // Execute modification callback
            $result = $operation($currentEnvelope);
            $newData = $result['data'] ?? $result;
            $expectedRevision = $result['expectedRevision'] ?? null;

            $currentRevision = (int)($currentEnvelope['_revision'] ?? 0);
            if ($expectedRevision !== null && $currentRevision !== $expectedRevision) {
                throw new \OptimisticLockException(
                    "Concurrency conflict: Expected revision {$expectedRevision}, but found {$currentRevision} in {$collectionName}."
                );
            }

            // Create pre-save auto backup of the current state before replacing
            if (file_exists($filePath)) {
                $rawCurrent = file_get_contents($filePath);
                if ($rawCurrent !== false) {
                    $this->createAutoBackup($category, $collectionName, $rawCurrent, $currentRevision);
                }
            }

            $newRevision = $currentRevision + 1;
            $newEnvelope = [
                '_schemaVersion' => '1.0.0',
                '_collection' => $collectionName,
                '_revision' => $newRevision,
                '_lastModified' => gmdate('Y-m-d\TH:i:s\Z'),
                'data' => $newData
            ];

            // Encode with strict formatting
            $encoded = json_encode(
                $newEnvelope,
                JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR
            );

            // Write to sibling temporary file
            $tempFile = $filePath . '.tmp.' . bin2hex(random_bytes(6));
            $tempFp = fopen($tempFile, 'w');
            if ($tempFp === false) {
                throw new \RuntimeException("Failed to create temporary storage file: {$tempFile}");
            }

            $bytesWritten = fwrite($tempFp, $encoded);
            fflush($tempFp);
            fclose($tempFp);

            if ($bytesWritten !== strlen($encoded)) {
                @unlink($tempFile);
                throw new \RuntimeException("Incomplete write to temporary storage file: {$tempFile}");
            }

            // Atomically replace target
            if (!rename($tempFile, $filePath)) {
                @unlink($tempFile);
                throw new \RuntimeException("Failed to atomically replace {$filePath} with {$tempFile}");
            }

            return [
                'envelope' => $newEnvelope,
                'returnValue' => $result['returnValue'] ?? $newData
            ];
        } finally {
            flock($lockFp, LOCK_UN);
            fclose($lockFp);
        }
    }

    /**
     * Write complete collection with atomic replacement and stable locking.
     */
    public function writeRaw(string $category, string $collectionName, array $payload, ?int $expectedRevision = null): array
    {
        $res = $this->withExclusiveLock($category, $collectionName, function ($current) use ($payload, $expectedRevision) {
            return [
                'data' => $payload['data'] ?? $payload,
                'expectedRevision' => $expectedRevision
            ];
        });

        return $res['envelope'];
    }

    /**
     * Create automated pre-save snapshot.
     */
    private function createAutoBackup(string $category, string $collectionName, string $rawJson, int $revision): void
    {
        if (!is_dir($this->autoBackupsPath)) {
            @mkdir($this->autoBackupsPath, 0750, true);
        }

        $timestamp = gmdate('Ymd_His');
        $backupFile = $this->autoBackupsPath . DIRECTORY_SEPARATOR . "{$category}_{$collectionName}_{$timestamp}_rev{$revision}.json";
        @file_put_contents($backupFile, $rawJson);

        $this->pruneAutoBackups();
    }

    private function pruneAutoBackups(): void
    {
        $files = glob($this->autoBackupsPath . DIRECTORY_SEPARATOR . '*.json');
        if ($files === false || count($files) <= $this->maxAutoBackups) {
            return;
        }

        usort($files, fn($a, $b) => filemtime($a) <=> filemtime($b));
        $toDeleteCount = count($files) - $this->maxAutoBackups;
        for ($i = 0; $i < $toDeleteCount; $i++) {
            @unlink($files[$i]);
        }
    }

    /**
     * Get single record by ID from a collection list.
     */
    public function getItem(string $category, string $collectionName, string $id): ?array
    {
        $data = $this->readData($category, $collectionName);
        if (!is_array($data)) {
            return null;
        }

        foreach ($data as $item) {
            if (is_array($item) && isset($item['id']) && (string)$item['id'] === $id) {
                return $item;
            }
        }

        return null;
    }

    /**
     * Create and append new item under stable exclusive lock.
     */
    public function createItem(string $category, string $collectionName, array $item): array
    {
        if (empty($item['id'])) {
            $item['id'] = $this->generateId(substr($collectionName, 0, 4) . '-');
        }

        $now = gmdate('Y-m-d\TH:i:s\Z');
        $item['createdAt'] = $item['createdAt'] ?? $now;
        $item['updatedAt'] = $now;

        $res = $this->withExclusiveLock($category, $collectionName, function ($current) use ($item, $collectionName) {
            $data = is_array($current['data']) ? $current['data'] : [];

            foreach ($data as $existing) {
                if (is_array($existing) && isset($existing['id']) && (string)$existing['id'] === (string)$item['id']) {
                    throw new \InvalidArgumentException("Record with ID '{$item['id']}' already exists in {$collectionName}.");
                }
            }

            array_unshift($data, $item);
            return [
                'data' => $data,
                'returnValue' => $item
            ];
        });

        return $res['returnValue'];
    }

    /**
     * Update existing record under stable exclusive lock.
     */
    public function updateItem(string $category, string $collectionName, string $id, array $updates, ?int $expectedRevision = null): array
    {
        $res = $this->withExclusiveLock($category, $collectionName, function ($current) use ($id, $updates, $collectionName, $expectedRevision) {
            $data = is_array($current['data']) ? $current['data'] : [];
            $found = false;
            $updatedItem = null;

            foreach ($data as $idx => $item) {
                if (is_array($item) && isset($item['id']) && (string)$item['id'] === (string)$id) {
                    $updates['id'] = $id; // Preserve ID
                    $updates['updatedAt'] = gmdate('Y-m-d\TH:i:s\Z');
                    $updatedItem = array_merge($item, $updates);
                    $data[$idx] = $updatedItem;
                    $found = true;
                    break;
                }
            }

            if (!$found) {
                throw new \RuntimeException("Record with ID '{$id}' not found in {$collectionName}.");
            }

            return [
                'data' => $data,
                'expectedRevision' => $expectedRevision,
                'returnValue' => $updatedItem
            ];
        });

        return $res['returnValue'];
    }

    /**
     * Delete an item by ID under stable exclusive lock.
     */
    public function deleteItem(string $category, string $collectionName, string $id, ?int $expectedRevision = null): bool
    {
        $res = $this->withExclusiveLock($category, $collectionName, function ($current) use ($id, $expectedRevision) {
            $data = is_array($current['data']) ? $current['data'] : [];
            $filtered = [];
            $found = false;

            foreach ($data as $item) {
                if (is_array($item) && isset($item['id']) && (string)$item['id'] === (string)$id) {
                    $found = true;
                    continue;
                }
                $filtered[] = $item;
            }

            if (!$found) {
                return [
                    'data' => $data,
                    'returnValue' => false
                ];
            }

            return [
                'data' => $filtered,
                'expectedRevision' => $expectedRevision,
                'returnValue' => true
            ];
        });

        return $res['returnValue'];
    }

    /**
     * Update entire object data under stable exclusive lock.
     */
    public function updateObject(string $category, string $collectionName, array $newData, ?int $expectedRevision = null): array
    {
        $res = $this->withExclusiveLock($category, $collectionName, function ($current) use ($newData, $expectedRevision) {
            return [
                'data' => $newData,
                'expectedRevision' => $expectedRevision,
                'returnValue' => $newData
            ];
        });

        return $res['returnValue'];
    }

    /**
     * Generate secure unique ID with optional prefix.
     */
    public function generateId(string $prefix = ''): string
    {
        return $prefix . bin2hex(random_bytes(6)) . '-' . time();
    }
}

// Custom Exception classes
class SecurityException extends \RuntimeException {}
class OptimisticLockException extends \RuntimeException {}

if (!class_exists('OptimisticLockException', false)) {
    class_alias('ONR\\Core\\OptimisticLockException', 'OptimisticLockException');
}
