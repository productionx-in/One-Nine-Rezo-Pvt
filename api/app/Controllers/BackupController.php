<?php
declare(strict_types=1);

namespace ONR\Controllers;

use ONR\Core\App;
use ONR\Core\Request;
use ONR\Core\Response;

class BackupController
{
    public function list(Request $request, Response $response): void
    {
        $app = App::getInstance();
        $snapshots = $app->getBackup()->getSnapshots();
        $response->success($snapshots, 'Backup snapshots retrieved.')->send();
    }

    public function create(Request $request, Response $response): void
    {
        $app = App::getInstance();
        $user = $app->getAuth()->getCurrentUser();
        $createdBy = $user['name'] ?? 'System';

        $snapshot = $app->getBackup()->createSnapshot('Manual', $createdBy);

        $app->getAudit()->log(
            $user['id'] ?? 'usr-sys',
            $createdBy,
            'BACKUP',
            'system',
            $snapshot['id'],
            "Created manual backup snapshot: {$snapshot['filename']}",
            $request->getClientIp()
        );

        $response->success($snapshot, 'Snapshot created successfully.', 201)->send();
    }

    public function download(Request $request, Response $response, array $params): void
    {
        $id = $params['id'] ?? '';
        $app = App::getInstance();
        $content = $app->getBackup()->getSnapshotContent($id);

        if ($content === null) {
            $response->notFound("Snapshot '{$id}' not found.")->send();
            return;
        }

        $filename = "onr-snapshot-{$id}.json";
        $response->setHeader('Content-Type', 'application/json; charset=utf-8');
        $response->setHeader('Content-Disposition', "attachment; filename=\"{$filename}\"");
        echo $content;
        exit(0);
    }

    public function restore(Request $request, Response $response): void
    {
        $body = $request->getBody();
        $id = (string)($body['id'] ?? '');

        if (empty($id)) {
            $response->error('Snapshot ID is required for restoration.', 'VALIDATION_ERROR', 400)->send();
            return;
        }

        $app = App::getInstance();
        $user = $app->getAuth()->getCurrentUser();
        $restoredBy = $user['name'] ?? 'System';

        try {
            $result = $app->getBackup()->restoreSnapshot($id, $restoredBy);

            $app->getAudit()->log(
                $user['id'] ?? 'usr-sys',
                $restoredBy,
                'RESTORE',
                'system',
                $id,
                "Restored system to snapshot {$id}. Pre-restore backup: {$result['safetySnapshotId']}",
                $request->getClientIp()
            );

            $response->success($result, "System successfully restored to snapshot {$id}.")->send();
        } catch (\Throwable $e) {
            $response->error($e->getMessage(), 'RESTORE_FAILED', 500)->send();
        }
    }
}
