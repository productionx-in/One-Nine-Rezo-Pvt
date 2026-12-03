<?php
declare(strict_types=1);

namespace ONR\Controllers;

use ONR\Core\App;
use ONR\Core\Request;
use ONR\Core\Response;

class PublicContentController
{
    /**
     * Public published projects feed.
     */
    public function getProjects(Request $request, Response $response): void
    {
        $app = App::getInstance();
        $storage = $app->getStorage();
        $projects = $storage->readData('content', 'projects') ?: [];

        $category = (string)$request->getQuery('category', '');
        $status = (string)$request->getQuery('status', '');
        $search = strtolower(trim((string)$request->getQuery('search', '')));

        $published = array_filter($projects, function ($p) use ($category, $status, $search) {
            // Must be published for public feed
            if (($p['publicationStatus'] ?? 'published') !== 'published') {
                return false;
            }
            if ($category !== '' && $category !== 'all' && strcasecmp($p['category'] ?? '', $category) !== 0) {
                return false;
            }
            if ($status !== '' && $status !== 'all') {
                $normStatus = strtolower(str_replace(['-', ' '], '', $status));
                $pNormStatus = strtolower(str_replace(['-', ' '], '', $p['status'] ?? ''));
                if ($normStatus !== $pNormStatus) {
                    return false;
                }
            }
            if ($search !== '') {
                $name = strtolower($p['name'] ?? $p['title'] ?? '');
                $loc = strtolower($p['location'] ?? '');
                if (!str_contains($name, $search) && !str_contains($loc, $search)) {
                    return false;
                }
            }
            return true;
        });

        // Sort by displayOrder
        usort($published, fn($a, $b) => ($a['displayOrder'] ?? 0) <=> ($b['displayOrder'] ?? 0));

        $response->success(array_values($published), 'Published projects retrieved.')->send();
    }

    /**
     * Public published articles feed.
     */
    public function getArticles(Request $request, Response $response): void
    {
        $app = App::getInstance();
        $storage = $app->getStorage();
        $articles = $storage->readData('content', 'blogs') ?: [];

        $category = (string)$request->getQuery('category', '');
        $published = array_filter($articles, function ($a) use ($category) {
            if (($a['status'] ?? 'published') !== 'published') {
                return false;
            }
            if ($category !== '' && $category !== 'all' && strcasecmp($a['category'] ?? '', $category) !== 0) {
                return false;
            }
            return true;
        });

        $response->success(array_values($published), 'Published articles retrieved.')->send();
    }

    /**
     * Public published market news dispatches.
     */
    public function getNews(Request $request, Response $response): void
    {
        $app = App::getInstance();
        $storage = $app->getStorage();
        $news = $storage->readData('content', 'news') ?: [];

        $locality = (string)$request->getQuery('locality', '');
        $published = array_filter($news, function ($n) use ($locality) {
            if (($n['status'] ?? 'published') !== 'published') {
                return false;
            }
            if ($locality !== '' && $locality !== 'all' && strcasecmp($n['localityTag'] ?? '', $locality) !== 0) {
                return false;
            }
            return true;
        });

        $response->success(array_values($published), 'Published market news retrieved.')->send();
    }

    /**
     * Public published media coverage features.
     */
    public function getMedia(Request $request, Response $response): void
    {
        $app = App::getInstance();
        $storage = $app->getStorage();
        $features = $storage->readData('content', 'media') ?: [];

        $published = array_filter($features, fn($f) => ($f['status'] ?? 'published') === 'published');
        usort($published, fn($a, $b) => ($a['displayOrder'] ?? 0) <=> ($b['displayOrder'] ?? 0));

        $response->success(array_values($published), 'Published media coverage retrieved.')->send();
    }

    /**
     * Public published FAQs.
     */
    public function getFaqs(Request $request, Response $response): void
    {
        $app = App::getInstance();
        $storage = $app->getStorage();
        $faqs = $storage->readData('content', 'faqs') ?: [];

        $page = (string)$request->getQuery('page', '');
        $published = array_filter($faqs, function ($f) use ($page) {
            if (($f['status'] ?? 'published') !== 'published') {
                return false;
            }
            if ($page !== '' && $page !== 'all' && strcasecmp($f['pageAssignment'] ?? '', $page) !== 0) {
                return false;
            }
            return true;
        });

        usort($published, fn($a, $b) => ($a['displayOrder'] ?? 0) <=> ($b['displayOrder'] ?? 0));

        $response->success(array_values($published), 'Published FAQs retrieved.')->send();
    }

    /**
     * Public website settings and contact information.
     */
    public function getSettings(Request $request, Response $response): void
    {
        $app = App::getInstance();
        $storage = $app->getStorage();
        $settings = $storage->readData('content', 'site-settings') ?: [];

        $response->success($settings, 'Public website settings retrieved.')->send();
    }

    /**
     * Public CMS page content.
     */
    public function getPage(Request $request, Response $response, array $params): void
    {
        $pageId = $params['id'] ?? '';
        $app = App::getInstance();
        $storage = $app->getStorage();
        $pages = $storage->readData('content', 'pages') ?: [];

        foreach ($pages as $p) {
            if (($p['id'] ?? '') === $pageId || ($p['urlPath'] ?? '') === $pageId || ($p['urlPath'] ?? '') === '/' . $pageId) {
                $response->success($p, 'Page content retrieved.')->send();
                return;
            }
        }

        $response->notFound("Page '{$pageId}' not found.")->send();
    }
}
