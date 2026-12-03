<?php
declare(strict_types=1);

namespace ONR\Controllers;

use ONR\Core\App;
use ONR\Core\Request;
use ONR\Core\Response;

class ProjectController
{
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
        $storage = $app->getStorage();
        $raw = $storage->readRaw('content', 'projects');
        $projects = $raw['data'] ?? [];

        $search = strtolower(trim((string)$request->getQuery('search', '')));
        $status = (string)$request->getQuery('status', '');
        $category = (string)$request->getQuery('category', '');
        $publicationStatus = (string)$request->getQuery('publicationStatus', '');

        $filtered = array_filter($projects, function ($p) use ($search, $status, $category, $publicationStatus) {
            if ($search !== '') {
                $name = strtolower($p['name'] ?? $p['title'] ?? '');
                $location = strtolower($p['location'] ?? '');
                $dev = strtolower($p['developer'] ?? '');
                if (!str_contains($name, $search) && !str_contains($location, $search) && !str_contains($dev, $search)) {
                    return false;
                }
            }
            if ($status !== '' && $status !== 'all') {
                $normStatus = strtolower(str_replace(['-', ' '], '', $status));
                $pNormStatus = strtolower(str_replace(['-', ' '], '', $p['status'] ?? ''));
                if ($normStatus !== $pNormStatus) {
                    return false;
                }
            }
            if ($category !== '' && $category !== 'all') {
                if (strcasecmp($p['category'] ?? '', $category) !== 0) {
                    return false;
                }
            }
            if ($publicationStatus !== '' && $publicationStatus !== 'all' && ($p['publicationStatus'] ?? '') !== $publicationStatus) {
                return false;
            }
            return true;
        });

        $page = max(1, (int)$request->getQuery('page', 1));
        $limit = max(1, min(100, (int)$request->getQuery('limit', 50)));
        $total = count($filtered);
        $sliced = array_slice(array_values($filtered), ($page - 1) * $limit, $limit);

        $response->success($sliced, 'Projects retrieved successfully.', 200, [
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
        $projects = $app->getStorage()->readData('content', 'projects') ?: [];

        foreach ($projects as $project) {
            if (($project['id'] ?? '') === $idOrSlug || ($project['slug'] ?? '') === $idOrSlug) {
                $response->success($project, 'Project retrieved.')->send();
                return;
            }
        }

        $response->notFound("Project '{$idOrSlug}' not found.")->send();
    }

    public function create(Request $request, Response $response): void
    {
        $body = $request->getBody();
        $name = trim((string)($body['name'] ?? $body['title'] ?? ''));
        if ($name === '') {
            $response->error('Project name is required.', 'VALIDATION_ERROR', 400)->send();
            return;
        }

        $app = App::getInstance();
        $storage = $app->getStorage();
        $user = $app->getAuth()->getCurrentUser();

        $slug = !empty($body['slug']) ? $this->slugify((string)$body['slug']) : $this->slugify($name);

        // Verify slug uniqueness
        $existing = $storage->readData('content', 'projects') ?: [];
        foreach ($existing as $p) {
            if (($p['slug'] ?? '') === $slug) {
                $slug .= '-' . bin2hex(random_bytes(2));
                break;
            }
        }

        $rawStatus = (string)($body['status'] ?? 'Ongoing');
        $normStatus = 'Ongoing';
        if (preg_match('/complete/i', $rawStatus)) {
            $normStatus = 'Completed';
        } elseif (preg_match('/ready/i', $rawStatus)) {
            $normStatus = 'Ready to Move';
        } elseif (preg_match('/pre[- ]?launch/i', $rawStatus)) {
            $normStatus = 'Pre-Launch';
        }

        $project = array_merge([
            'id' => 'proj-' . bin2hex(random_bytes(4)),
            'name' => $name,
            'title' => $name,
            'slug' => $slug,
            'location' => (string)($body['location'] ?? 'Hyderabad, Telangana'),
            'propertyType' => (string)($body['propertyType'] ?? 'Luxury Villa'),
            'configuration' => (string)($body['configuration'] ?? '4 BHK'),
            'price' => (string)($body['price'] ?? 'Price on Request'),
            'status' => $normStatus,
            'publicationStatus' => in_array($body['publicationStatus'] ?? '', ['published', 'draft', 'archived'], true) ? $body['publicationStatus'] : 'draft',
            'reraNumber' => (string)($body['reraNumber'] ?? ''),
            'imageUrl' => (string)($body['imageUrl'] ?? 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'),
            'category' => (string)($body['category'] ?? 'villas'),
            'overview' => (string)($body['overview'] ?? ''),
            'developer' => (string)($body['developer'] ?? 'Authorized Partner Representation'),
            'onrRole' => (string)($body['onrRole'] ?? 'Strategic Representation'),
            'microMarket' => (string)($body['microMarket'] ?? 'Western Hyderabad Corridor'),
            'highlights' => is_array($body['highlights'] ?? null) ? $body['highlights'] : ['Prime Growth Corridor', '100% Vastu Compliant'],
            'units' => (string)($body['units'] ?? ''),
            'possessionDate' => (string)($body['possessionDate'] ?? ''),
            'approvalStatus' => (string)($body['approvalStatus'] ?? 'Approved'),
            'builtUpArea' => (string)($body['builtUpArea'] ?? ''),
            'roadWidth' => (string)($body['roadWidth'] ?? ''),
            'keyFeatures' => is_array($body['keyFeatures'] ?? null) ? $body['keyFeatures'] : [],
            'isFeatured' => (bool)($body['isFeatured'] ?? false),
            'displayOrder' => (int)($body['displayOrder'] ?? count($existing) + 1),
            'createdAt' => gmdate('Y-m-d\TH:i:s\Z'),
            'updatedAt' => gmdate('Y-m-d\TH:i:s\Z')
        ], $body);
        $project['name'] = $name;
        $project['title'] = $name;
        $project['slug'] = $slug;

        $created = $storage->createItem('content', 'projects', $project);

        $app->getAudit()->log(
            $user['id'] ?? 'usr-sys',
            $user['name'] ?? 'System',
            'CREATE',
            'projects',
            $created['id'],
            "Created project '{$created['name']}'",
            $request->getClientIp()
        );

        $response->success($created, 'Project created successfully.', 201)->send();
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

        if (isset($body['title']) && empty($body['name'])) {
            $body['name'] = $body['title'];
        } elseif (isset($body['name']) && empty($body['title'])) {
            $body['title'] = $body['name'];
        }

        if (!empty($body['name']) && empty($body['slug'])) {
            $body['slug'] = $this->slugify((string)$body['name']);
        }

        try {
            $updated = $storage->updateItem('content', 'projects', $id, $body, $expectedRevision);

            $app->getAudit()->log(
                $user['id'] ?? 'usr-sys',
                $user['name'] ?? 'System',
                'UPDATE',
                'projects',
                $id,
                "Updated project '{$updated['name']}'",
                $request->getClientIp()
            );

            $response->success($updated, 'Project updated successfully.')->send();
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

        $body = $request->getBody() ?: [];
        $expectedRevision = null;
        if (isset($body['_revision'])) {
            $expectedRevision = (int)$body['_revision'];
        } elseif ($request->getQuery('_revision') !== null) {
            $expectedRevision = (int)$request->getQuery('_revision');
        }

        $project = $storage->getItem('content', 'projects', $id);
        if (!$project) {
            $response->notFound("Project '{$id}' not found.")->send();
            return;
        }

        try {
            $deleted = $storage->deleteItem('content', 'projects', $id, $expectedRevision);
            if (!$deleted) {
                $response->notFound("Project '{$id}' not found.")->send();
                return;
            }

            $app->getAudit()->log(
                $user['id'] ?? 'usr-sys',
                $user['name'] ?? 'System',
                'DELETE',
                'projects',
                $id,
                "Deleted project '{$project['name']}'",
                $request->getClientIp()
            );

            $response->success(['id' => $id], "Project '{$project['name']}' deleted.")->send();
        } catch (\OptimisticLockException $e) {
            $response->conflict($e->getMessage())->send();
        } catch (\RuntimeException $e) {
            $response->notFound($e->getMessage())->send();
        } catch (\Throwable $e) {
            $response->serverError($e->getMessage())->send();
        }
    }
}
