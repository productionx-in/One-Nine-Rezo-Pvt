<?php
declare(strict_types=1);

namespace ONR\Services;

use ONR\Core\JsonStorage;

class BackupService
{
    private JsonStorage $storage;
    private string $storageBasePath;

    public function __construct(JsonStorage $storage, string $storageBasePath)
    {
        $this->storage = $storage;
        $this->storageBasePath = rtrim($storageBasePath, '/\\');
    }

    public function getSnapshots(): array
    {
        $index = $this->storage->readData('backups', 'index');
        return is_array($index) ? $index : [];
    }

    public function createSnapshot(string $trigger = 'Manual', string $createdBy = 'System'): array
    {
        $timestamp = gmdate('Y-m-d\TH:i:s\Z');
        $dateSlug = gmdate('Ymd-His');
        $filename = "onr-backup-{$dateSlug}-" . strtolower(str_replace(' ', '-', $trigger)) . ".json";
        $snapshotId = 'snap-' . bin2hex(random_bytes(4)) . '-' . time();

        $contentDir = $this->storageBasePath . DIRECTORY_SEPARATOR . 'content';
        $seoDir = $this->storageBasePath . DIRECTORY_SEPARATOR . 'seo';
        $usersDir = $this->storageBasePath . DIRECTORY_SEPARATOR . 'users';

        $snapshotPayload = [
            '_metadata' => [
                'snapshotId' => $snapshotId,
                'filename' => $filename,
                'timestamp' => $timestamp,
                'trigger' => $trigger,
                'createdBy' => $createdBy,
                'version' => '1.0.0',
            ],
            'content' => [],
            'seo' => [],
            'users' => []
        ];

        // Read content files
        foreach (glob($contentDir . DIRECTORY_SEPARATOR . '*.json') ?: [] as $file) {
            $key = basename($file, '.json');
            $snapshotPayload['content'][$key] = json_decode((string)file_get_contents($file), true);
        }

        // Read seo files
        foreach (glob($seoDir . DIRECTORY_SEPARATOR . '*.json') ?: [] as $file) {
            $key = basename($file, '.json');
            $snapshotPayload['seo'][$key] = json_decode((string)file_get_contents($file), true);
        }

        // Read users (without modifying)
        foreach (glob($usersDir . DIRECTORY_SEPARATOR . '*.json') ?: [] as $file) {
            $key = basename($file, '.json');
            $snapshotPayload['users'][$key] = json_decode((string)file_get_contents($file), true);
        }

        $jsonEncoded = json_encode($snapshotPayload, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
        $sizeBytes = strlen($jsonEncoded);
        $checksum = 'sha256:' . substr(hash('sha256', $jsonEncoded), 0, 16);

        // Save snapshot file to storage/backups/
        $backupDir = $this->storageBasePath . DIRECTORY_SEPARATOR . 'backups';
        if (!is_dir($backupDir)) {
            @mkdir($backupDir, 0750, true);
        }

        $destFile = $backupDir . DIRECTORY_SEPARATOR . $filename;
        file_put_contents($destFile, $jsonEncoded);

        // Record snapshot in index
        $indexEntry = [
            'id' => $snapshotId,
            'filename' => $filename,
            'timestamp' => $timestamp,
            'trigger' => $trigger,
            'status' => 'verified',
            'sizeBytes' => $sizeBytes,
            'checksum' => $checksum,
            'createdBy' => $createdBy,
            'itemsCount' => [
                'projects' => count($snapshotPayload['content']['projects']['data'] ?? []),
                'blogs' => count($snapshotPayload['content']['blogs']['data'] ?? []),
                'news' => count($snapshotPayload['content']['news']['data'] ?? []),
                'media' => count($snapshotPayload['content']['media']['data'] ?? []),
                'pages' => count($snapshotPayload['content']['pages']['data'] ?? []),
                'settings' => 1
            ]
        ];

        $this->storage->createItem('backups', 'index', $indexEntry);

        return $indexEntry;
    }

    public function getSnapshotContent(string $id): ?string
    {
        $index = $this->getSnapshots();
        $target = null;
        foreach ($index as $item) {
            if (isset($item['id']) && $item['id'] === $id) {
                $target = $item;
                break;
            }
        }

        if (!$target) {
            return null;
        }

        $filePath = $this->storageBasePath . DIRECTORY_SEPARATOR . 'backups' . DIRECTORY_SEPARATOR . $target['filename'];
        if (!file_exists($filePath)) {
            return null;
        }

        return file_get_contents($filePath);
    }

    public function restoreSnapshot(string $id, string $restoredBy = 'System'): array
    {
        $content = $this->getSnapshotContent($id);
        if ($content === null) {
            throw new \RuntimeException("Snapshot file not found on disk for ID: {$id}");
        }

        $decoded = json_decode($content, true);
        if (!is_array($decoded) || !isset($decoded['content'])) {
            throw new \RuntimeException("Corrupted or invalid snapshot structure: missing content payload.");
        }

        // Create safety backup of current state first
        $safetyBackup = $this->createSnapshot('Pre-Save Auto', "Auto Safety Before Restoring {$id}");

        // Restore content collections
        foreach ($decoded['content'] as $collectionName => $data) {
            $this->storage->writeRaw('content', $collectionName, $data);
        }

        // Restore seo collections if present
        if (isset($decoded['seo']) && is_array($decoded['seo'])) {
            foreach ($decoded['seo'] as $collectionName => $data) {
                $this->storage->writeRaw('seo', $collectionName, $data);
            }
        }

        return [
            'restoredSnapshotId' => $id,
            'safetySnapshotId' => $safetyBackup['id'],
            'restoredAt' => gmdate('Y-m-d\TH:i:s\Z')
        ];
    }
}
