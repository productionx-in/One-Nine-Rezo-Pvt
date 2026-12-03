<?php
declare(strict_types=1);

namespace ONR\Controllers;

use ONR\Core\App;
use ONR\Core\Request;
use ONR\Core\Response;

class SettingsController
{
    public function get(Request $request, Response $response): void
    {
        $app = App::getInstance();
        $storage = $app->getStorage();
        $raw = $storage->readRaw('content', 'site-settings');

        $response->success($raw['data'], 'Website settings retrieved.', 200, [
            'revision' => $raw['_revision'],
            'lastModified' => $raw['_lastModified']
        ])->send();
    }

    public function update(Request $request, Response $response): void
    {
        $body = $request->getBody();
        if (!is_array($body)) {
            $response->error('Payload must be a JSON object.', 'INVALID_PAYLOAD', 400)->send();
            return;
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

        $body['updatedAt'] = gmdate('Y-m-d\TH:i:s\Z');

        try {
            $updated = $storage->updateObject('content', 'site-settings', $body, $expectedRevision);

            $app->getAudit()->log(
                $user['id'] ?? 'usr-sys',
                $user['name'] ?? 'System',
                'UPDATE',
                'settings',
                'site-settings',
                'Updated global website settings and contact details',
                $request->getClientIp()
            );

            $response->success($updated, 'Website settings saved successfully.')->send();
        } catch (\OptimisticLockException $e) {
            $response->conflict($e->getMessage())->send();
        } catch (\Throwable $e) {
            $response->serverError($e->getMessage())->send();
        }
    }
}
