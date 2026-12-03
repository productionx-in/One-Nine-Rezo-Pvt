<?php
declare(strict_types=1);

namespace ONR\Controllers;

use ONR\Core\App;
use ONR\Core\Request;
use ONR\Core\Response;

class FaqController
{
    private const VALID_PAGES = ['homepage', 'services', 'projects', 'mycasa', 'about'];

    public function list(Request $request, Response $response): void
    {
        $app = App::getInstance();
        $raw = $app->getStorage()->readRaw('content', 'faqs');
        $faqs = $raw['data'] ?? [];

        $page = (string)$request->getQuery('page', '');
        $status = (string)$request->getQuery('status', '');
        $search = strtolower(trim((string)$request->getQuery('search', '')));

        $filtered = array_filter($faqs, function ($f) use ($page, $status, $search) {
            if ($page !== '' && $page !== 'all' && ($f['pageAssignment'] ?? '') !== $page) {
                return false;
            }
            if ($status !== '' && $status !== 'all' && ($f['status'] ?? '') !== $status) {
                return false;
            }
            if ($search !== '') {
                $q = strtolower($f['question'] ?? '');
                $a = strtolower($f['answer'] ?? '');
                $c = strtolower($f['category'] ?? '');
                if (!str_contains($q, $search) && !str_contains($a, $search) && !str_contains($c, $search)) {
                    return false;
                }
            }
            return true;
        });

        // Sort by displayOrder
        usort($filtered, fn($a, $b) => ($a['displayOrder'] ?? 0) <=> ($b['displayOrder'] ?? 0));

        $response->success(array_values($filtered), 'FAQs retrieved.', 200, [
            'revision' => $raw['_revision'],
            'lastModified' => $raw['_lastModified']
        ])->send();
    }

    public function get(Request $request, Response $response, array $params): void
    {
        $id = $params['id'] ?? '';
        $app = App::getInstance();
        $faq = $app->getStorage()->getItem('content', 'faqs', $id);

        if (!$faq) {
            $response->notFound("FAQ '{$id}' not found.")->send();
            return;
        }

        $response->success($faq, 'FAQ item retrieved.')->send();
    }

    public function create(Request $request, Response $response): void
    {
        $body = $request->getBody();
        if (!is_array($body) || empty($body['question']) || empty($body['answer'])) {
            $response->error('Question and answer are required.', 'VALIDATION_ERROR', 400)->send();
            return;
        }

        $page = (string)($body['pageAssignment'] ?? 'homepage');
        if (!in_array($page, self::VALID_PAGES, true)) {
            $response->error("Invalid page assignment '{$page}'.", 'VALIDATION_ERROR', 400)->send();
            return;
        }

        $app = App::getInstance();
        $storage = $app->getStorage();
        $user = $app->getAuth()->getCurrentUser();
        $allFaqs = $storage->readData('content', 'faqs') ?: [];

        $faq = [
            'id' => 'faq-' . bin2hex(random_bytes(4)),
            'question' => trim((string)$body['question']),
            'answer' => trim((string)$body['answer']),
            'pageAssignment' => $page,
            'category' => trim((string)($body['category'] ?? 'Advisory Process')),
            'displayOrder' => (int)($body['displayOrder'] ?? count($allFaqs) + 1),
            'status' => in_array($body['status'] ?? '', ['published', 'draft'], true) ? $body['status'] : 'draft',
            'createdAt' => gmdate('Y-m-d\TH:i:s\Z'),
            'updatedAt' => gmdate('Y-m-d\TH:i:s\Z')
        ];

        $created = $storage->createItem('content', 'faqs', $faq);

        $app->getAudit()->log(
            $user['id'] ?? 'usr-sys',
            $user['name'] ?? 'System',
            'CREATE',
            'faqs',
            $created['id'],
            "Created FAQ: " . substr($created['question'], 0, 40),
            $request->getClientIp()
        );

        $response->success($created, 'FAQ item created.', 201)->send();
    }

    public function update(Request $request, Response $response, array $params): void
    {
        $id = $params['id'] ?? '';
        $body = $request->getBody();

        if (!is_array($body)) {
            $response->error('Payload must be a JSON object.', 'INVALID_PAYLOAD', 400)->send();
            return;
        }

        if (isset($body['pageAssignment']) && !in_array($body['pageAssignment'], self::VALID_PAGES, true)) {
            $response->error("Invalid page assignment.", 'VALIDATION_ERROR', 400)->send();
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

        try {
            $updated = $storage->updateItem('content', 'faqs', $id, $body, $expectedRevision);

            $app->getAudit()->log(
                $user['id'] ?? 'usr-sys',
                $user['name'] ?? 'System',
                'UPDATE',
                'faqs',
                $id,
                "Updated FAQ: " . substr($updated['question'] ?? $id, 0, 40),
                $request->getClientIp()
            );

            $response->success($updated, 'FAQ updated.')->send();
        } catch (\OptimisticLockException $e) {
            $response->conflict($e->getMessage())->send();
        } catch (\RuntimeException $e) {
            $response->notFound($e->getMessage())->send();
        } catch (\Throwable $e) {
            $response->serverError($e->getMessage())->send();
        }
    }

    public function delete(Request $request, Response $response, array $params): void
    {
        $id = $params['id'] ?? '';
        $app = App::getInstance();
        $storage = $app->getStorage();
        $user = $app->getAuth()->getCurrentUser();
        $expectedRevision = $request->get('_revision') ? (int)$request->get('_revision') : null;

        $faq = $storage->getItem('content', 'faqs', $id);
        if (!$faq) {
            $response->notFound("FAQ '{$id}' not found.")->send();
            return;
        }

        try {
            $deleted = $storage->deleteItem('content', 'faqs', $id, $expectedRevision);
            if (!$deleted) {
                $response->notFound("FAQ '{$id}' not found.")->send();
                return;
            }

            $app->getAudit()->log(
                $user['id'] ?? 'usr-sys',
                $user['name'] ?? 'System',
                'DELETE',
                'faqs',
                $id,
                "Deleted FAQ: " . substr($faq['question'], 0, 40),
                $request->getClientIp()
            );

            $response->success(['id' => $id], "FAQ deleted.")->send();
        } catch (\OptimisticLockException $e) {
            $response->conflict($e->getMessage())->send();
        } catch (\RuntimeException $e) {
            $response->notFound($e->getMessage())->send();
        } catch (\Throwable $e) {
            $response->serverError($e->getMessage())->send();
        }
    }

    public function reorder(Request $request, Response $response): void
    {
        $body = $request->getBody();
        $orderList = $body['orders'] ?? $body;

        if (!is_array($orderList)) {
            $response->error('Order list array required: [{ id, displayOrder }].', 'INVALID_PAYLOAD', 400)->send();
            return;
        }

        $app = App::getInstance();
        $storage = $app->getStorage();
        $user = $app->getAuth()->getCurrentUser();

        $storage->withExclusiveLock('content', 'faqs', function ($current) use ($orderList) {
            $data = is_array($current['data']) ? $current['data'] : [];
            $orderMap = [];
            foreach ($orderList as $item) {
                if (isset($item['id'], $item['displayOrder'])) {
                    $orderMap[(string)$item['id']] = (int)$item['displayOrder'];
                }
            }

            foreach ($data as $idx => $faq) {
                $id = (string)($faq['id'] ?? '');
                if (isset($orderMap[$id])) {
                    $data[$idx]['displayOrder'] = $orderMap[$id];
                }
            }

            usort($data, fn($a, $b) => ($a['displayOrder'] ?? 0) <=> ($b['displayOrder'] ?? 0));
            return ['data' => $data];
        });

        $app->getAudit()->log(
            $user['id'] ?? 'usr-sys',
            $user['name'] ?? 'System',
            'UPDATE',
            'faqs',
            null,
            "Reordered FAQ items",
            $request->getClientIp()
        );

        $response->success(null, 'FAQ order updated successfully.')->send();
    }
}
