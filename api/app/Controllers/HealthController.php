<?php
declare(strict_types=1);

namespace ONR\Controllers;

use ONR\Core\App;
use ONR\Core\Request;
use ONR\Core\Response;

class HealthController
{
    public function check(Request $request, Response $response): void
    {
        $app = App::getInstance();
        $storage = $app->getStorage();
        $config = $app->getConfig();

        $storagePath = $config['storage']['base_path'] ?? '';
        $isWritable = is_dir($storagePath) && is_writable($storagePath);

        $health = [
            'status' => $isWritable ? 'operational' : 'degraded',
            'php_version' => PHP_VERSION,
            'storage_engine' => 'Pure JSON (flock + atomic replace)',
            'storage_writable' => $isWritable,
            'app_version' => $config['app']['version'] ?? '1.0.0',
            'timezone' => date_default_timezone_get(),
            'timestamp' => gmdate('Y-m-d\TH:i:s\Z')
        ];

        $statusCode = $isWritable ? 200 : 503;
        $response->success($health, 'One Nine Rezo CMS API is operational', $statusCode)->send();
    }
}
