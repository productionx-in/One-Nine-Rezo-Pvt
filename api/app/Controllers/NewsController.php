<?php
declare(strict_types=1);

namespace ONR\Controllers;

use ONR\Core\App;
use ONR\Core\Request;
use ONR\Core\Response;

class NewsController
{
    private function sanitizeHtml(string $html): string
    {
        $allowedTags = '<p><br><hr><h1><h2><h3><h4><h5><h6><strong><b><em><i><u><s><blockquote><ul><ol><li><a><img>';
        $clean = strip_tags($html, $allowedTags);
        $clean = preg_replace('/\s+on[a-z]+\s*=\s*("[^"]*"|\'[^\']*\'|[^\s>]+)/i', '', $clean) ?? $clean;
        $clean = preg_replace('/href\s*=\s*["\']\s*javascript:[^"\']*["\']/i', 'href="#"', $clean) ?? $clean;
        return $clean;
    }

    private function slugify(string $text): string
    {
        $text = preg_replace('~[^\pL\d]+~u', '-', $text) ?? '';
        $text = iconv('utf-8', 'us-ascii//TRANSLIT', $text) ?: $text;
        $text = preg_replace('~[^-\w]+~', '', $text) ?? '';
        $text = trim($text, '-');
        $text = preg_replace('~-+~', '-', $text) ?? '';
        return strtolower($text);
    }

    public function list(Request $request, Response $response): void
    {
        $app = App::getInstance();
        $raw = $app->getStorage()->readRaw('content', 'news');
        $news = $raw['data'] ?? [];

        $locality = (string)$request->getQuery('locality', '');
        $status = (string)$request->getQuery('status', '');
        $search = strtolower(trim((string)$request->getQuery('search', '')));

        $filtered = array_filter($news, function ($item) use ($locality, $status, $search) {
            if ($locality !== '' && $locality !== 'all' && ($item['localityTag'] ?? '') !== $locality) {
                return false;
            }
            if ($status !== '' && $status !== 'all' && ($item['status'] ?? '') !== $status) {
                return false;
            }
            if ($search !== '') {
                $title = strtolower($item['title'] ?? '');
                $summary = strtolower($item['summary'] ?? '');
                $source = strtolower($item['source'] ?? '');
                if (!str_contains($title, $search) && !str_contains($summary, $search) && !str_contains($source, $search)) {
                    return false;
                }
            }
            return true;
        });

        $page = max(1, (int)$request->getQuery('page', 1));
        $limit = max(1, min(100, (int)$request->getQuery('limit', 50)));
        $total = count($filtered);
        $sliced = array_slice(array_values($filtered), ($page - 1) * $limit, $limit);

        $response->success($sliced, 'Market news dispatches retrieved.', 200, [
            'total' => $total,
            'page' => $page,
            'limit' => $limit,
            'revision' => $raw['_revision'],
            'lastModified' => $raw['_lastModified']
        ])->send();
    }

    public function get(Request $request, Response $response, array $params): void
    {
        $idOrSlug = $params['id'] ?? '';
        $app = App::getInstance();
        $news = $app->getStorage()->readData('content', 'news') ?: [];

        foreach ($news as $item) {
            if (($item['id'] ?? '') === $idOrSlug || ($item['slug'] ?? '') === $idOrSlug) {
                $response->success($item, 'Dispatch retrieved.')->send();
                return;
            }
        }

        $response->notFound("News dispatch '{$idOrSlug}' not found.")->send();
    }

    public function create(Request $request, Response $response): void
    {
        $body = $request->getBody();
        if (!is_array($body) || empty($body['title'])) {
            $response->error('Dispatch headline is required.', 'VALIDATION_ERROR', 400)->send();
            return;
        }

        $app = App::getInstance();
        $storage = $app->getStorage();
        $user = $app->getAuth()->getCurrentUser();

        $title = trim((string)$body['title']);
        $slug = !empty($body['slug']) ? $this->slugify((string)$body['slug']) : $this->slugify($title);
        $content = !empty($body['content']) ? $this->sanitizeHtml((string)$body['content']) : '<p></p>';

        $item = [
            'id' => 'news-' . bin2hex(random_bytes(4)),
            'title' => $title,
            'slug' => $slug,
            'category' => (string)($body['category'] ?? 'Infrastructure'),
            'source' => (string)($body['source'] ?? 'Telangana Infrastructure Bureau'),
            'sourceUrl' => (string)($body['sourceUrl'] ?? ''),
            'localityTag' => (string)($body['localityTag'] ?? 'Outer Ring Road (ORR)'),
            'summary' => (string)($body['summary'] ?? ''),
            'content' => $content,
            'imageUrl' => (string)($body['imageUrl'] ?? 'https://images.unsplash.com/photo-1541888946425-d0fbb18f15f7?auto=format&fit=crop&w=1200&q=80'),
            'imageAlt' => (string)($body['imageAlt'] ?? $title),
            'date' => (string)($body['date'] ?? gmdate('F d, Y')),
            'readTime' => (string)($body['readTime'] ?? '3 min read'),
            'isLeadStory' => (bool)($body['isLeadStory'] ?? false),
            'isBreaking' => (bool)($body['isBreaking'] ?? false),
            'status' => in_array($body['status'] ?? '', ['published', 'draft'], true) ? $body['status'] : 'draft',
            'createdAt' => gmdate('Y-m-d\TH:i:s\Z'),
            'updatedAt' => gmdate('Y-m-d\TH:i:s\Z')
        ];

        $created = $storage->createItem('content', 'news', $item);

        $app->getAudit()->log(
            $user['id'] ?? 'usr-sys',
            $user['name'] ?? 'System',
            'CREATE',
            'news',
            $created['id'],
            "Created news dispatch '{$created['title']}'",
            $request->getClientIp()
        );

        $response->success($created, 'News dispatch posted.', 201)->send();
    }

    public function update(Request $request, Response $response, array $params): void
    {
        $id = $params['id'] ?? '';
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

        if (isset($body['content'])) {
            $body['content'] = $this->sanitizeHtml((string)$body['content']);
        }
        if (!empty($body['title']) && empty($body['slug'])) {
            $body['slug'] = $this->slugify((string)$body['title']);
        }

        try {
            $updated = $storage->updateItem('content', 'news', $id, $body, $expectedRevision);

            $app->getAudit()->log(
                $user['id'] ?? 'usr-sys',
                $user['name'] ?? 'System',
                'UPDATE',
                'news',
                $id,
                "Updated news dispatch '{$updated['title']}'",
                $request->getClientIp()
            );

            $response->success($updated, 'News dispatch updated.')->send();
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

        $item = $storage->getItem('content', 'news', $id);
        if (!$item) {
            $response->notFound("News dispatch '{$id}' not found.")->send();
            return;
        }

        try {
            $deleted = $storage->deleteItem('content', 'news', $id, $expectedRevision);
            if (!$deleted) {
                $response->notFound("News dispatch '{$id}' not found.")->send();
                return;
            }

            $app->getAudit()->log(
                $user['id'] ?? 'usr-sys',
                $user['name'] ?? 'System',
                'DELETE',
                'news',
                $id,
                "Deleted news dispatch '{$item['title']}'",
                $request->getClientIp()
            );

            $response->success(['id' => $id], "News dispatch '{$item['title']}' deleted.")->send();
        } catch (\OptimisticLockException $e) {
            $response->conflict($e->getMessage())->send();
        } catch (\RuntimeException $e) {
            $response->notFound($e->getMessage())->send();
        } catch (\Throwable $e) {
            $response->serverError($e->getMessage())->send();
        }
    }
}
