<?php
declare(strict_types=1);

namespace ONR\Controllers;

use ONR\Core\App;
use ONR\Core\Request;
use ONR\Core\Response;

class ArticleController
{
    private function sanitizeHtml(string $html): string
    {
        // Strip dangerous scripts and event handlers
        $allowedTags = '<p><br><hr><h1><h2><h3><h4><h5><h6><strong><b><em><i><u><s>'
            . '<blockquote><ul><ol><li><a><img><table><thead><tbody><tr><th><td>';
        
        $clean = strip_tags($html, $allowedTags);
        // Remove on* inline event handlers (e.g. onload, onerror)
        $clean = preg_replace('/\s+on[a-z]+\s*=\s*("[^"]*"|\'[^\']*\'|[^\s>]+)/i', '', $clean) ?? $clean;
        // Remove javascript: pseudo-protocols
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
        $raw = $app->getStorage()->readRaw('content', 'blogs');
        $articles = $raw['data'] ?? [];

        $category = (string)$request->getQuery('category', '');
        $status = (string)$request->getQuery('status', '');
        $search = strtolower(trim((string)$request->getQuery('search', '')));

        $filtered = array_filter($articles, function ($a) use ($category, $status, $search) {
            if ($category !== '' && $category !== 'all' && ($a['category'] ?? '') !== $category) {
                return false;
            }
            if ($status !== '' && $status !== 'all' && ($a['status'] ?? '') !== $status) {
                return false;
            }
            if ($search !== '') {
                $title = strtolower($a['title'] ?? '');
                $author = strtolower($a['author'] ?? '');
                $excerpt = strtolower($a['excerpt'] ?? '');
                if (!str_contains($title, $search) && !str_contains($author, $search) && !str_contains($excerpt, $search)) {
                    return false;
                }
            }
            return true;
        });

        $page = max(1, (int)$request->getQuery('page', 1));
        $limit = max(1, min(100, (int)$request->getQuery('limit', 50)));
        $total = count($filtered);
        $sliced = array_slice(array_values($filtered), ($page - 1) * $limit, $limit);

        $response->success($sliced, 'Articles retrieved successfully.', 200, [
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
        $articles = $app->getStorage()->readData('content', 'blogs') ?: [];

        foreach ($articles as $a) {
            if (($a['id'] ?? '') === $idOrSlug || ($a['slug'] ?? '') === $idOrSlug) {
                $response->success($a, 'Article retrieved.')->send();
                return;
            }
        }

        $response->notFound("Article '{$idOrSlug}' not found.")->send();
    }

    public function create(Request $request, Response $response): void
    {
        $body = $request->getBody();
        if (!is_array($body) || empty($body['title'])) {
            $response->error('Article title is required.', 'VALIDATION_ERROR', 400)->send();
            return;
        }

        $app = App::getInstance();
        $storage = $app->getStorage();
        $user = $app->getAuth()->getCurrentUser();

        $title = trim((string)$body['title']);
        $slug = !empty($body['slug']) ? $this->slugify((string)$body['slug']) : $this->slugify($title);

        $contentHtml = !empty($body['contentHtml']) ? $this->sanitizeHtml((string)$body['contentHtml']) : '<p></p>';

        $article = [
            'id' => 'blog-' . bin2hex(random_bytes(4)),
            'title' => $title,
            'slug' => $slug,
            'category' => (string)($body['category'] ?? 'Market Insights'),
            'author' => (string)($body['author'] ?? ($user['name'] ?? 'One Nine Rezo Editorial Desk')),
            'excerpt' => (string)($body['excerpt'] ?? ''),
            'contentHtml' => $contentHtml,
            'imageUrl' => (string)($body['imageUrl'] ?? 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80'),
            'imageAlt' => (string)($body['imageAlt'] ?? $title),
            'tags' => is_array($body['tags'] ?? null) ? $body['tags'] : ['Hyderabad Real Estate'],
            'date' => (string)($body['date'] ?? gmdate('F Y')),
            'readTime' => (string)($body['readTime'] ?? '5 min read'),
            'isFeatured' => (bool)($body['isFeatured'] ?? false),
            'status' => in_array($body['status'] ?? '', ['published', 'draft', 'archived'], true) ? $body['status'] : 'draft',
            'seoTitle' => (string)($body['seoTitle'] ?? $title),
            'seoDescription' => (string)($body['seoDescription'] ?? ($body['excerpt'] ?? '')),
            'canonicalUrl' => (string)($body['canonicalUrl'] ?? "https://oneninerezo.com/#/blogs/{$slug}"),
            'createdAt' => gmdate('Y-m-d\TH:i:s\Z'),
            'updatedAt' => gmdate('Y-m-d\TH:i:s\Z')
        ];

        $created = $storage->createItem('content', 'blogs', $article);

        $app->getAudit()->log(
            $user['id'] ?? 'usr-sys',
            $user['name'] ?? 'System',
            'CREATE',
            'blogs',
            $created['id'],
            "Created article '{$created['title']}'",
            $request->getClientIp()
        );

        $response->success($created, 'Article published or drafted.', 201)->send();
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

        if (isset($body['contentHtml'])) {
            $body['contentHtml'] = $this->sanitizeHtml((string)$body['contentHtml']);
        }
        if (!empty($body['title']) && empty($body['slug'])) {
            $body['slug'] = $this->slugify((string)$body['title']);
        }

        try {
            $updated = $storage->updateItem('content', 'blogs', $id, $body, $expectedRevision);

            $app->getAudit()->log(
                $user['id'] ?? 'usr-sys',
                $user['name'] ?? 'System',
                'UPDATE',
                'blogs',
                $id,
                "Updated article '{$updated['title']}'",
                $request->getClientIp()
            );

            $response->success($updated, 'Article updated.')->send();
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

        $article = $storage->getItem('content', 'blogs', $id);
        if (!$article) {
            $response->notFound("Article '{$id}' not found.")->send();
            return;
        }

        try {
            $deleted = $storage->deleteItem('content', 'blogs', $id, $expectedRevision);
            if (!$deleted) {
                $response->notFound("Article '{$id}' not found.")->send();
                return;
            }

            $app->getAudit()->log(
                $user['id'] ?? 'usr-sys',
                $user['name'] ?? 'System',
                'DELETE',
                'blogs',
                $id,
                "Deleted article '{$article['title']}'",
                $request->getClientIp()
            );

            $response->success(['id' => $id], "Article deleted.")->send();
        } catch (\OptimisticLockException $e) {
            $response->conflict($e->getMessage())->send();
        } catch (\RuntimeException $e) {
            $response->notFound($e->getMessage())->send();
        } catch (\Throwable $e) {
            $response->serverError($e->getMessage())->send();
        }
    }
}
