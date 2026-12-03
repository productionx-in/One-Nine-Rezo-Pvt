<?php
declare(strict_types=1);

// Global fatal-error and exception JSON safeguards (prevents raw HTML 500 pages)
set_exception_handler(function (\Throwable $e) {
    if (!headers_sent()) {
        http_response_code(500);
        header('Content-Type: application/json; charset=utf-8');
    }
    echo json_encode([
        'success' => false,
        'error' => [
            'code' => 'SERVER_EXCEPTION',
            'message' => $e->getMessage(),
            'file' => basename($e->getFile()),
            'line' => $e->getLine()
        ]
    ]);
    exit(1);
});

register_shutdown_function(function () {
    $error = error_get_last();
    if ($error && in_array($error['type'], [E_ERROR, E_PARSE, E_CORE_ERROR, E_COMPILE_ERROR])) {
        if (!headers_sent()) {
            http_response_code(500);
            header('Content-Type: application/json; charset=utf-8');
        }
        echo json_encode([
            'success' => false,
            'error' => [
                'code' => 'FATAL_PHP_ERROR',
                'message' => $error['message'],
                'file' => basename($error['file']),
                'line' => $error['line']
            ]
        ]);
    }
});

// Built-in PHP server router support
if (php_sapi_name() === 'cli-server') {
    $uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
    $filePath = __DIR__ . $uri;
    if ($uri !== '/' && file_exists($filePath) && !str_ends_with($filePath, '.php')) {
        return false; // serve static file directly
    }
}

// Security headers
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');

// Path-resilient PSR-4 Autoloader for ONR namespace
// Supports both cPanel deployment layout (public_html/api/app/) and local dev (backend/app/)
spl_autoload_register(function (string $class) {
    $prefix = 'ONR\\';
    $len = strlen($prefix);
    if (strncmp($prefix, $class, $len) !== 0) {
        return;
    }

    $relativeClass = substr($class, $len);
    $relativeFile = str_replace('\\', '/', $relativeClass) . '.php';

    // Check cPanel layout (__DIR__/app/) first, then local dev (dirname(__DIR__)/app/)
    $file = file_exists(__DIR__ . '/app/' . $relativeFile)
        ? __DIR__ . '/app/' . $relativeFile
        : dirname(__DIR__) . '/app/' . $relativeFile;

    if (file_exists($file)) {
        require_once $file;
    }
});

// Locate configuration (supports parent, root, and sibling directory layouts for cPanel)
$configCandidates = [
    dirname(__DIR__, 2) . '/onr_private/config/app.php', // Outside public_html (e.g. /home/user/onr_private)
    dirname(__DIR__) . '/onr_private/config/app.php',    // Inside public_html (e.g. /home/user/public_html/onr_private)
    __DIR__ . '/../onr_private/config/app.php',          // Sibling to api/ inside public_html
    __DIR__ . '/../../onr_private/config/app.php',       // Sibling to public_html/
    dirname(__DIR__, 2) . '/config/app.php',
    dirname(__DIR__) . '/config/app.example.php',
];

$config = null;
foreach ($configCandidates as $candidate) {
    if (file_exists($candidate)) {
        $config = require $candidate;
        break;
    }
}

if (!$config) {
    http_response_code(500);
    header('Content-Type: application/json; charset=utf-8');
    echo '{"success":false,"error":{"code":"CONFIG_NOT_FOUND","message":"Application configuration not found in onr_private/config/app.php."}}';
    exit(1);
}

// Bootstrap Application
$app = new \ONR\Core\App($config);

// Path-resilient routes loader (supports cPanel public_html/api/config/routes.php and local dev backend/config/routes.php)
$routesFile = file_exists(__DIR__ . '/config/routes.php')
    ? __DIR__ . '/config/routes.php'
    : dirname(__DIR__) . '/config/routes.php';

if (!file_exists($routesFile)) {
    http_response_code(500);
    header('Content-Type: application/json; charset=utf-8');
    echo '{"success":false,"error":{"code":"ROUTES_NOT_FOUND","message":"Routes configuration not found at ' . addslashes($routesFile) . '."}}';
    exit(1);
}

$registerRoutes = require $routesFile;
$registerRoutes($app);

// Run request lifecycle
$app->run();
