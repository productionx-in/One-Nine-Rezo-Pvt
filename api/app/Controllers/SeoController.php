<?php
declare(strict_types=1);

namespace ONR\Controllers;

use ONR\Core\App;
use ONR\Core\Request;
use ONR\Core\Response;

class SeoController
{
    public function getMetadata(Request $request, Response $response): void
    {
        $app = App::getInstance();
        $storage = $app->getStorage();
        $raw = $storage->readRaw('seo', 'metadata');
        $response->success($raw['data'], 'SEO metadata retrieved.', 200, [
            'revision' => $raw['_revision'],
            'lastModified' => $raw['_lastModified']
        ])->send();
    }

    public function updateMetadata(Request $request, Response $response): void
    {
        $body = $request->getBody();
        if (!is_array($body)) {
            $response->error('Payload must be an object of page metadata.', 'INVALID_PAYLOAD', 400)->send();
            return;
        }

        $app = App::getInstance();
        $storage = $app->getStorage();
        $user = $app->getAuth()->getCurrentUser();

        $updated = $storage->updateObject('seo', 'metadata', $body);

        $app->getAudit()->log(
            $user['id'] ?? 'usr-sys',
            $user['name'] ?? 'System',
            'UPDATE',
            'seo',
            'metadata',
            'Updated global page SEO metadata',
            $request->getClientIp()
        );

        $response->success($updated, 'SEO metadata updated.')->send();
    }

    public function getRedirects(Request $request, Response $response): void
    {
        $app = App::getInstance();
        $storage = $app->getStorage();
        $redirects = $storage->readData('seo', 'redirects');
        $response->success($redirects, 'Redirect rules retrieved.')->send();
    }

    public function addRedirect(Request $request, Response $response): void
    {
        $body = $request->getBody();
        if (!is_array($body) || empty($body['sourcePath']) || empty($body['destinationUrl'])) {
            $response->error('sourcePath and destinationUrl are required.', 'VALIDATION_ERROR', 400)->send();
            return;
        }

        $source = '/' . ltrim(trim((string)$body['sourcePath']), '/');
        $dest = trim((string)$body['destinationUrl']);

        // Prevent self redirect loop
        if ($source === $dest || $source === parse_url($dest, PHP_URL_PATH)) {
            $response->error('Source path and destination URL cannot be identical (redirect loop).', 'VALIDATION_ERROR', 422)->send();
            return;
        }

        // Prevent unsafe protocols
        if (!preg_match('#^(https?://|/)#i', $dest)) {
            $response->error('Destination URL must begin with http://, https://, or a relative slash /.', 'INVALID_URL', 422)->send();
            return;
        }

        $app = App::getInstance();
        $storage = $app->getStorage();
        $user = $app->getAuth()->getCurrentUser();

        $rule = [
            'id' => 'red-' . bin2hex(random_bytes(4)),
            'sourcePath' => $source,
            'destinationUrl' => $dest,
            'statusCode' => in_array((int)($body['statusCode'] ?? 301), [301, 302], true) ? (int)$body['statusCode'] : 301,
            'isActive' => (bool)($body['isActive'] ?? true),
            'createdAt' => gmdate('Y-m-d\TH:i:s\Z')
        ];

        $created = $storage->createItem('seo', 'redirects', $rule);

        $app->getAudit()->log(
            $user['id'] ?? 'usr-sys',
            $user['name'] ?? 'System',
            'CREATE',
            'seo',
            $rule['id'],
            "Created URL redirect: {$rule['sourcePath']} -> {$rule['destinationUrl']}",
            $request->getClientIp()
        );

        $response->success($created, 'Redirect rule created.', 201)->send();
    }

    public function updateRedirect(Request $request, Response $response, array $params): void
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

        try {
            $updated = $storage->updateItem('seo', 'redirects', $id, $body);

            $app->getAudit()->log(
                $user['id'] ?? 'usr-sys',
                $user['name'] ?? 'System',
                'UPDATE',
                'seo',
                $id,
                "Updated redirect rule {$id}",
                $request->getClientIp()
            );

            $response->success($updated, 'Redirect rule updated.')->send();
        } catch (\RuntimeException $e) {
            $response->notFound($e->getMessage())->send();
        }
    }

    public function deleteRedirect(Request $request, Response $response, array $params): void
    {
        $id = $params['id'] ?? '';
        $app = App::getInstance();
        $storage = $app->getStorage();
        $user = $app->getAuth()->getCurrentUser();

        $deleted = $storage->deleteItem('seo', 'redirects', $id);
        if (!$deleted) {
            $response->notFound("Redirect rule '{$id}' not found.")->send();
            return;
        }

        $app->getAudit()->log(
            $user['id'] ?? 'usr-sys',
            $user['name'] ?? 'System',
            'DELETE',
            'seo',
            $id,
            "Deleted redirect rule {$id}",
            $request->getClientIp()
        );

        $response->success(['id' => $id], 'Redirect rule deleted.')->send();
    }

    public function generateSitemapXml(Request $request, Response $response): void
    {
        $app = App::getInstance();
        $storage = $app->getStorage();
        $baseUrl = rtrim((string)$app->getConfig('app.baseUrl', 'https://oneninerezo.com'), '/');

        $pages = $storage->readData('seo', 'metadata') ?: [];

        $xml = '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
        $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";

        foreach ($pages as $path => $meta) {
            $url = $baseUrl . (str_starts_with($path, '/') ? $path : '/' . $path);
            $lastmod = !empty($meta['lastModified']) ? substr($meta['lastModified'], 0, 10) : gmdate('Y-m-d');
            $priority = $path === '/' ? '1.0' : '0.8';

            $xml .= "  <url>\n";
            $xml .= "    <loc>" . htmlspecialchars($url, ENT_XML1) . "</loc>\n";
            $xml .= "    <lastmod>{$lastmod}</lastmod>\n";
            $xml .= "    <changefreq>weekly</changefreq>\n";
            $xml .= "    <priority>{$priority}</priority>\n";
            $xml .= "  </url>\n";
        }

        $xml .= '</urlset>';

        $response->raw($xml, 'application/xml; charset=utf-8')->send();
    }

    public function getRobotsTxt(Request $request, Response $response): void
    {
        $app = App::getInstance();
        $baseUrl = rtrim((string)$app->getConfig('app.baseUrl', 'https://oneninerezo.com'), '/');

        $txt = "# One Nine Rezo — Production robots.txt\n"
             . "User-agent: *\n"
             . "Allow: /\n"
             . "Disallow: /admin/\n"
             . "Disallow: /api/\n\n"
             . "Sitemap: {$baseUrl}/sitemap.xml\n";

        $response->raw($txt, 'text/plain; charset=utf-8')->send();
    }
}
