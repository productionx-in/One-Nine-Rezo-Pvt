<?php
declare(strict_types=1);

namespace ONR\Core;

use ONR\Auth\AuthService;
use ONR\Auth\SessionManager;
use ONR\Services\AuditService;
use ONR\Services\BackupService;

class App
{
    private static ?App $instance = null;
    private array $config;
    private JsonStorage $storage;
    private SessionManager $session;
    private AuthService $auth;
    private AuditService $audit;
    private BackupService $backup;
    private Router $router;

    public function __construct(array $config)
    {
        $this->config = $config;
        self::$instance = $this;

        // Set timezone
        date_default_timezone_set($this->config['app']['timezone'] ?? 'UTC');

        // Initialize core services
        $this->storage = new JsonStorage(
            $this->config['storage']['base_path'],
            $this->config['storage']['auto_backups_path'] ?? null,
            (int)($this->config['storage']['max_auto_backups'] ?? 50)
        );

        $this->session = new SessionManager($this->config['session'] ?? []);
        $this->audit = new AuditService($this->storage);
        $this->backup = new BackupService($this->storage, $this->config['storage']['base_path']);
        $this->auth = new AuthService($this->storage, $this->session, $this->audit, $this->config['auth'] ?? []);
        $this->router = new Router();

        $this->setupGlobalErrorHandling();
    }

    public static function getInstance(): App
    {
        if (self::$instance === null) {
            throw new \RuntimeException("App has not been initialized yet.");
        }
        return self::$instance;
    }

    private function setupGlobalErrorHandling(): void
    {
        set_exception_handler(function (\Throwable $e) {
            $response = new Response();
            $statusCode = 500;
            $code = 'INTERNAL_ERROR';

            if ($e instanceof OptimisticLockException) {
                $statusCode = 409;
                $code = 'CONCURRENCY_CONFLICT';
            } elseif ($e instanceof SecurityException) {
                $statusCode = 403;
                $code = 'SECURITY_VIOLATION';
            } elseif ($e instanceof \InvalidArgumentException) {
                $statusCode = 400;
                $code = 'INVALID_ARGUMENT';
            }

            $details = [];
            if ($this->config['app']['debug'] ?? false) {
                $details = [
                    'exception' => get_class($e),
                    'file' => $e->getFile(),
                    'line' => $e->getLine(),
                    'trace' => array_slice(explode("\n", $e->getTraceAsString()), 0, 5)
                ];
            }

            $response->error($e->getMessage(), $code, $statusCode, $details)->send();
        });
    }

    public function getConfig(?string $key = null, $default = null)
    {
        if ($key === null) {
            return $this->config;
        }

        $parts = explode('.', $key);
        $current = $this->config;
        foreach ($parts as $part) {
            if (!is_array($current) || !array_key_exists($part, $current)) {
                return $default;
            }
            $current = $current[$part];
        }

        return $current;
    }

    public function getStorage(): JsonStorage
    {
        return $this->storage;
    }

    public function getSession(): SessionManager
    {
        return $this->session;
    }

    public function getAuth(): AuthService
    {
        return $this->auth;
    }

    public function getAudit(): AuditService
    {
        return $this->audit;
    }

    public function getBackup(): BackupService
    {
        return $this->backup;
    }

    public function getRouter(): Router
    {
        return $this->router;
    }

    public function run(): void
    {
        $request = new Request();
        $response = new Response();
        $this->router->dispatch($request, $response);
    }
}
