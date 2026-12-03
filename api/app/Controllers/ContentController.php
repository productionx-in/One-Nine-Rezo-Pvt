<?php
declare(strict_types=1);

namespace ONR\Controllers;

use ONR\Core\App;
use ONR\Core\Request;
use ONR\Core\Response;

class ContentController
{
    private const VALID_COLLECTIONS = [
        'projects',
        'blogs',
        'news',
        'media',
        'media-library',
        'faqs',
        'enquiries',
        'pages',
        'site-settings'
    ];

    private function validateType(string $type, Response $response): bool
    {
        if (!in_array($type, self::VALID_COLLECTIONS, true)) {
            $response->notFound("Content collection '{$type}' does not exist.")->send();
            return false;
        }
        return true;
    }

    public function list(Request $request, Response $response, array $params): void
    {
        $type = $params['type'] ?? '';
        if (!$this->validateType($type, $response)) {
            return;
        }

        $app = App::getInstance();
        $storage = $app->getStorage();

        $raw = $storage->readRaw('content', $type);
        $response->success($raw['data'], "Retrieved {$type} collection.", 200, [
            'revision' => $raw['_revision'],
            'lastModified' => $raw['_lastModified']
        ])->send();
    }

    public function get(Request $request, Response $response, array $params): void
    {
        $type = $params['type'] ?? '';
        $id = $params['id'] ?? '';

        if (!$this->validateType($type, $response)) {
            return;
        }

        $app = App::getInstance();
        $storage = $app->getStorage();

        $item = $storage->getItem('content', $type, $id);
        if (!$item) {
            $response->notFound("Item '{$id}' not found in {$type}.")->send();
            return;
        }

        $response->success($item, "Retrieved item {$id}.")->send();
    }

    public function create(Request $request, Response $response, array $params): void
    {
        $type = $params['type'] ?? '';
        if (!$this->validateType($type, $response)) {
            return;
        }

        $body = $request->getBody();
        if (!is_array($body) || empty($body)) {
            $response->error('Request payload must be a non-empty JSON object.', 'INVALID_PAYLOAD', 400)->send();
            return;
        }

        $app = App::getInstance();
        $storage = $app->getStorage();
        $user = $app->getAuth()->getCurrentUser();

        try {
            $created = $storage->createItem('content', $type, $body);

            // Audit log
            $app->getAudit()->log(
                $user['id'] ?? 'usr-sys',
                $user['name'] ?? 'System',
                'CREATE',
                $type,
                $created['id'] ?? null,
                "Created new record in {$type}: " . ($created['title'] ?? $created['name'] ?? $created['question'] ?? 'Item'),
                $request->getClientIp()
            );

            $response->success($created, "Item created in {$type}.", 201)->send();
        } catch (\InvalidArgumentException $e) {
            $response->error($e->getMessage(), 'DUPLICATE_ID', 409)->send();
        } catch (\Throwable $e) {
            $response->serverError($e->getMessage())->send();
        }
    }

    public function update(Request $request, Response $response, array $params): void
    {
        $type = $params['type'] ?? '';
        $id = $params['id'] ?? '';

        if (!$this->validateType($type, $response)) {
            return;
        }

        $body = $request->getBody();
        if (!is_array($body)) {
            $response->error('Request payload must be a valid JSON object.', 'INVALID_PAYLOAD', 400)->send();
            return;
        }

        $app = App::getInstance();
        $storage = $app->getStorage();
        $user = $app->getAuth()->getCurrentUser();
        $expectedRevision = $request->get('_revision') ? (int)$request->get('_revision') : null;

        try {
            // If type is site-settings, update entire object
            if ($type === 'site-settings') {
                $updated = $storage->updateObject('content', 'site-settings', $body, $expectedRevision);
            } else {
                $updated = $storage->updateItem('content', $type, $id, $body, $expectedRevision);
            }

            // Audit log
            $app->getAudit()->log(
                $user['id'] ?? 'usr-sys',
                $user['name'] ?? 'System',
                'UPDATE',
                $type,
                $id,
                "Updated record {$id} in {$type}",
                $request->getClientIp()
            );

            $response->success($updated, "Item updated in {$type}.")->send();
        } catch (\RuntimeException $e) {
            $response->notFound($e->getMessage())->send();
        } catch (\Throwable $e) {
            $response->serverError($e->getMessage())->send();
        }
    }

    public function delete(Request $request, Response $response, array $params): void
    {
        $type = $params['type'] ?? '';
        $id = $params['id'] ?? '';

        if (!$this->validateType($type, $response)) {
            return;
        }

        $app = App::getInstance();
        $storage = $app->getStorage();
        $user = $app->getAuth()->getCurrentUser();
        $expectedRevision = $request->get('_revision') ? (int)$request->get('_revision') : null;

        $deleted = $storage->deleteItem('content', $type, $id, $expectedRevision);
        if (!$deleted) {
            $response->notFound("Item '{$id}' not found in {$type}.")->send();
            return;
        }

        // Audit log
        $app->getAudit()->log(
            $user['id'] ?? 'usr-sys',
            $user['name'] ?? 'System',
            'DELETE',
            $type,
            $id,
            "Deleted record {$id} from {$type}",
            $request->getClientIp()
        );

        $response->success(['id' => $id], "Item {$id} deleted from {$type}.")->send();
    }
}
