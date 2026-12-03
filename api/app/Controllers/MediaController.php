<?php
declare(strict_types=1);

namespace ONR\Controllers;

use ONR\Core\App;
use ONR\Core\Request;
use ONR\Core\Response;

class MediaController
{
    private const ALLOWED_MIME_TYPES = [
        'image/jpeg' => ['jpg', 'jpeg'],
        'image/png'  => ['png'],
        'image/webp' => ['webp']
    ];

    private const MAX_FILE_SIZE = 10485760; // 10MB

    /* -------------------------------------------------------------
     * SECTION 1: PRESS APPEARANCES & PODCASTS (/api/media/features)
     * ------------------------------------------------------------- */

    public function listFeatures(Request $request, Response $response): void
    {
        $app = App::getInstance();
        $raw = $app->getStorage()->readRaw('content', 'media');
        $features = $raw['data'] ?? [];

        $type = (string)$request->getQuery('type', '');
        $status = (string)$request->getQuery('status', '');
        $search = strtolower(trim((string)$request->getQuery('search', '')));

        $filtered = array_filter($features, function ($f) use ($type, $status, $search) {
            if ($type !== '' && $type !== 'all' && ($f['contentType'] ?? '') !== $type) {
                return false;
            }
            if ($status !== '' && $status !== 'all' && ($f['status'] ?? '') !== $status) {
                return false;
            }
            if ($search !== '') {
                $title = strtolower($f['title'] ?? '');
                $pub = strtolower($f['publication'] ?? '');
                $summary = strtolower($f['summary'] ?? '');
                if (!str_contains($title, $search) && !str_contains($pub, $search) && !str_contains($summary, $search)) {
                    return false;
                }
            }
            return true;
        });

        $response->success(array_values($filtered), 'Media coverage features retrieved.', 200, [
            'revision' => $raw['_revision'],
            'lastModified' => $raw['_lastModified']
        ])->send();
    }

    public function createFeature(Request $request, Response $response): void
    {
        $body = $request->getBody();
        if (!is_array($body) || empty($body['title']) || empty($body['publication'])) {
            $response->error('Title and publication name are required.', 'VALIDATION_ERROR', 400)->send();
            return;
        }

        $app = App::getInstance();
        $storage = $app->getStorage();
        $user = $app->getAuth()->getCurrentUser();

        $feature = [
            'id' => 'med-' . bin2hex(random_bytes(4)),
            'title' => trim((string)$body['title']),
            'publication' => trim((string)$body['publication']),
            'publicationLogo' => (string)($body['publicationLogo'] ?? ''),
            'date' => (string)($body['date'] ?? gmdate('F Y')),
            'coverageType' => (string)($body['coverageType'] ?? 'National Business Press'),
            'contentType' => in_array($body['contentType'] ?? '', ['Print & Digital Press', 'Videos & Podcasts', 'Editorial Columns'], true)
                ? $body['contentType']
                : 'Print & Digital Press',
            'summary' => (string)($body['summary'] ?? ''),
            'externalUrl' => $this->sanitizeUrl((string)($body['externalUrl'] ?? '')),
            'imageUrl' => (string)($body['imageUrl'] ?? 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80'),
            'imageAlt' => (string)($body['imageAlt'] ?? $body['title']),
            'isFeatured' => (bool)($body['isFeatured'] ?? false),
            'videoDuration' => (string)($body['videoDuration'] ?? ''),
            'videoEmbedUrl' => $this->sanitizeUrl((string)($body['videoEmbedUrl'] ?? '')),
            'status' => in_array($body['status'] ?? '', ['published', 'draft'], true) ? $body['status'] : 'draft',
            'displayOrder' => (int)($body['displayOrder'] ?? 1),
            'createdAt' => gmdate('Y-m-d\TH:i:s\Z'),
            'updatedAt' => gmdate('Y-m-d\TH:i:s\Z')
        ];

        $created = $storage->createItem('content', 'media', $feature);

        $app->getAudit()->log(
            $user['id'] ?? 'usr-sys',
            $user['name'] ?? 'System',
            'CREATE',
            'media',
            $created['id'],
            "Created media feature '{$created['title']}'",
            $request->getClientIp()
        );

        $response->success($created, 'Media feature created.', 201)->send();
    }

    public function updateFeature(Request $request, Response $response, array $params): void
    {
        $id = $params['id'] ?? '';
        $body = $request->getBody();

        if (!is_array($body)) {
            $response->error('Payload must be a JSON object.', 'INVALID_PAYLOAD', 400)->send();
            return;
        }

        if (isset($body['externalUrl'])) {
            $body['externalUrl'] = $this->sanitizeUrl((string)$body['externalUrl']);
        }
        if (isset($body['videoEmbedUrl'])) {
            $body['videoEmbedUrl'] = $this->sanitizeUrl((string)$body['videoEmbedUrl']);
        }

        $app = App::getInstance();
        $storage = $app->getStorage();
        $user = $app->getAuth()->getCurrentUser();
        $expectedRevision = null;
        if (isset($body['_revision'])) {
            $expectedRevision = (int)$body['_revision'];
            unset($body['_revision']);
        } elseif ($request->getQuery('_revision') !== null) {
            $expectedRevision = (int)$request->getQuery('_revision');
        }

        try {
            $updated = $storage->updateItem('content', 'media', $id, $body, $expectedRevision);

            $app->getAudit()->log(
                $user['id'] ?? 'usr-sys',
                $user['name'] ?? 'System',
                'UPDATE',
                'media',
                $id,
                "Updated media feature '{$updated['title']}'",
                $request->getClientIp()
            );

            $response->success($updated, 'Media feature updated.')->send();
        } catch (\OptimisticLockException $e) {
            $response->conflict($e->getMessage())->send();
        } catch (\RuntimeException $e) {
            $response->notFound($e->getMessage())->send();
        } catch (\Throwable $e) {
            $response->serverError($e->getMessage())->send();
        }
    }

    public function deleteFeature(Request $request, Response $response, array $params): void
    {
        $id = $params['id'] ?? '';
        $app = App::getInstance();
        $storage = $app->getStorage();
        $user = $app->getAuth()->getCurrentUser();
        $expectedRevision = $request->get('_revision') ? (int)$request->get('_revision') : null;

        $item = $storage->getItem('content', 'media', $id);
        if (!$item) {
            $response->notFound("Media feature '{$id}' not found.")->send();
            return;
        }

        try {
            $deleted = $storage->deleteItem('content', 'media', $id, $expectedRevision);
            if (!$deleted) {
                $response->notFound("Media feature '{$id}' not found.")->send();
                return;
            }

            $app->getAudit()->log(
                $user['id'] ?? 'usr-sys',
                $user['name'] ?? 'System',
                'DELETE',
                'media',
                $id,
                "Deleted media feature '{$item['title']}'",
                $request->getClientIp()
            );

            $response->success(['id' => $id], 'Media feature deleted.')->send();
        } catch (\OptimisticLockException $e) {
            $response->conflict($e->getMessage())->send();
        } catch (\RuntimeException $e) {
            $response->notFound($e->getMessage())->send();
        } catch (\Throwable $e) {
            $response->serverError($e->getMessage())->send();
        }
    }

    /* -------------------------------------------------------------
     * SECTION 2: MEDIA ASSET LIBRARY & UPLOAD (/api/media)
     * ------------------------------------------------------------- */

    public function listAssets(Request $request, Response $response): void
    {
        $app = App::getInstance();
        $raw = $app->getStorage()->readRaw('content', 'media-library');
        $assets = $raw['data'] ?? [];

        $type = (string)$request->getQuery('type', '');
        $search = strtolower(trim((string)$request->getQuery('search', '')));

        $filtered = array_filter($assets, function ($a) use ($type, $search) {
            if ($type !== '' && $type !== 'all' && ($a['mimeType'] ?? '') !== $type) {
                return false;
            }
            if ($search !== '') {
                $filename = strtolower($a['filename'] ?? '');
                $alt = strtolower($a['alt'] ?? '');
                if (!str_contains($filename, $search) && !str_contains($alt, $search)) {
                    return false;
                }
            }
            return true;
        });

        $response->success(array_values($filtered), 'Media library assets retrieved.', 200, [
            'revision' => $raw['_revision'],
            'lastModified' => $raw['_lastModified']
        ])->send();
    }

    public function uploadAsset(Request $request, Response $response): void
    {
        $file = $_FILES['file'] ?? $_FILES['image'] ?? null;

        if (!$file || !isset($file['error']) || $file['error'] !== UPLOAD_ERR_OK) {
            $errorCode = $file['error'] ?? UPLOAD_ERR_NO_FILE;
            $response->error("File upload failed with error code {$errorCode}.", 'UPLOAD_ERROR', 400)->send();
            return;
        }

        if ($file['size'] > self::MAX_FILE_SIZE) {
            $response->error('File size exceeds the 10MB limit.', 'FILE_TOO_LARGE', 413)->send();
            return;
        }

        $tmpPath = $file['tmp_name'];
        if (!is_uploaded_file($tmpPath)) {
            $response->error('Invalid upload attempt.', 'SECURITY_VIOLATION', 400)->send();
            return;
        }

        // Verify MIME type via finfo
        $finfo = finfo_open(FILEINFO_MIME_TYPE);
        $realMime = finfo_file($finfo, $tmpPath) ?: '';
        finfo_close($finfo);

        if (!array_key_exists($realMime, self::ALLOWED_MIME_TYPES)) {
            $response->error("Invalid file format ({$realMime}). Allowed: JPEG, PNG, WebP.", 'UNSUPPORTED_MEDIA_TYPE', 415)->send();
            return;
        }

        // Magic byte verification for true binary header authenticity
        $handle = fopen($tmpPath, 'rb');
        $headerBytes = $handle !== false ? fread($handle, 12) : '';
        if ($handle !== false) {
            fclose($handle);
        }

        $magicValid = false;
        if ($realMime === 'image/jpeg' && str_starts_with($headerBytes, "\xFF\xD8\xFF")) {
            $magicValid = true;
        } elseif ($realMime === 'image/png' && str_starts_with($headerBytes, "\x89PNG\x0D\x0A\x1A\x0A")) {
            $magicValid = true;
        } elseif ($realMime === 'image/webp' && str_starts_with($headerBytes, 'RIFF') && substr($headerBytes, 8, 4) === 'WEBP') {
            $magicValid = true;
        }

        if (!$magicValid) {
            $response->error('File binary signature verification failed. Invalid image payload.', 'INVALID_FILE_SIGNATURE', 422)->send();
            return;
        }

        // Validate image dimensions
        $imageInfo = @getimagesize($tmpPath);
        if ($imageInfo === false) {
            $response->error('Corrupted or forged image file detected.', 'INVALID_IMAGE', 422)->send();
            return;
        }

        $width = $imageInfo[0];
        $height = $imageInfo[1];

        // Safe filename generation
        $origExt = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
        $validExts = self::ALLOWED_MIME_TYPES[$realMime];
        $finalExt = in_array($origExt, $validExts, true) ? $origExt : $validExts[0];

        $cleanBaseName = preg_replace('/[^a-z0-9_-]/i', '-', pathinfo($file['name'], PATHINFO_FILENAME));
        $cleanBaseName = trim(substr($cleanBaseName, 0, 30), '-');
        $finalFilename = 'onr-' . ($cleanBaseName ?: 'asset') . '-' . bin2hex(random_bytes(4)) . '.' . $finalExt;

        // Ensure upload destination exists
        $uploadDir = dirname(__DIR__, 2) . '/public/uploads/media';
        if (!is_dir($uploadDir)) {
            @mkdir($uploadDir, 0755, true);
        }

        $destPath = $uploadDir . '/' . $finalFilename;
        if (!move_uploaded_file($tmpPath, $destPath)) {
            $response->error('Failed to move uploaded file to permanent storage.', 'UPLOAD_FAILED', 500)->send();
            return;
        }

        // Public accessible URL
        $assetUrl = '/uploads/media/' . $finalFilename;

        $app = App::getInstance();
        $storage = $app->getStorage();
        $user = $app->getAuth()->getCurrentUser();

        $assetRecord = [
            'id' => 'ast-' . bin2hex(random_bytes(4)),
            'filename' => $finalFilename,
            'url' => $assetUrl,
            'alt' => str_replace(['-', '_'], ' ', $cleanBaseName),
            'mimeType' => $realMime,
            'sizeBytes' => $file['size'],
            'dimensions' => ['width' => $width, 'height' => $height],
            'uploadedAt' => gmdate('Y-m-d\TH:i:s\Z'),
            'uploadedBy' => $user['name'] ?? 'Admin',
            'referencedBy' => []
        ];

        $storage->createItem('content', 'media-library', $assetRecord);

        $app->getAudit()->log(
            $user['id'] ?? 'usr-sys',
            $user['name'] ?? 'System',
            'CREATE',
            'media-library',
            $assetRecord['id'],
            "Uploaded media asset '{$finalFilename}' ({$width}x{$height}px)",
            $request->getClientIp()
        );

        $response->success($assetRecord, 'Media asset uploaded successfully.', 201)->send();
    }

    public function updateAssetAlt(Request $request, Response $response, array $params): void
    {
        $id = $params['id'] ?? '';
        $body = $request->getBody();

        if (!is_array($body) || !isset($body['alt'])) {
            $response->error('Alt text is required.', 'VALIDATION_ERROR', 400)->send();
            return;
        }

        $app = App::getInstance();
        $storage = $app->getStorage();
        $user = $app->getAuth()->getCurrentUser();

        try {
            $updated = $storage->updateItem('content', 'media-library', $id, [
                'alt' => trim((string)$body['alt'])
            ]);

            $app->getAudit()->log(
                $user['id'] ?? 'usr-sys',
                $user['name'] ?? 'System',
                'UPDATE',
                'media-library',
                $id,
                "Updated alt text for asset '{$updated['filename']}'",
                $request->getClientIp()
            );

            $response->success($updated, 'Asset alt text updated.')->send();
        } catch (\RuntimeException $e) {
            $response->notFound($e->getMessage())->send();
        }
    }

    public function deleteAsset(Request $request, Response $response, array $params): void
    {
        $id = $params['id'] ?? '';
        $app = App::getInstance();
        $storage = $app->getStorage();
        $user = $app->getAuth()->getCurrentUser();

        $asset = $storage->getItem('content', 'media-library', $id);
        if (!$asset) {
            $response->notFound("Asset '{$id}' not found.")->send();
            return;
        }

        // Delete from storage record
        $storage->deleteItem('content', 'media-library', $id);

        // Delete physical file if inside uploads directory
        if (!empty($asset['filename'])) {
            $physicalFile = dirname(__DIR__, 2) . '/public/uploads/media/' . basename($asset['filename']);
            if (file_exists($physicalFile)) {
                @unlink($physicalFile);
            }
        }

        $app->getAudit()->log(
            $user['id'] ?? 'usr-sys',
            $user['name'] ?? 'System',
            'DELETE',
            'media-library',
            $id,
            "Deleted asset '{$asset['filename']}'",
            $request->getClientIp()
        );

        $response->success(['id' => $id], 'Asset deleted.')->send();
    }

    private function sanitizeUrl(string $url): string
    {
        $url = trim($url);
        if ($url === '') return '';
        // Allow only http, https, or relative URL
        if (preg_match('#^(https?://|/)#i', $url)) {
            return $url;
        }
        return '';
    }
}
