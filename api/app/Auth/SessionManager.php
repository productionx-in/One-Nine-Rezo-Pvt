<?php
declare(strict_types=1);

namespace ONR\Auth;

class SessionManager
{
    private array $config;
    private bool $isStarted = false;

    public function __construct(array $config = [])
    {
        $this->config = array_merge([
            'name' => 'ONR_SESSID',
            'lifetime' => 86400,
            'path' => '/',
            'domain' => '',
            'secure' => false,
            'httponly' => true,
            'samesite' => 'Lax',
        ], $config);
    }

    public function start(): void
    {
        if ($this->isStarted || session_status() === PHP_SESSION_ACTIVE) {
            $this->isStarted = true;
            return;
        }

        ini_set('session.use_strict_mode', '1');
        ini_set('session.use_only_cookies', '1');
        ini_set('session.use_trans_sid', '0');

        session_name($this->config['name']);

        $isSecure = (bool)$this->config['secure']
            || (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off' && $_SERVER['HTTPS'] !== '')
            || (isset($_SERVER['SERVER_PORT']) && (int)$_SERVER['SERVER_PORT'] === 443)
            || (isset($_SERVER['HTTP_X_FORWARDED_PROTO']) && strtolower($_SERVER['HTTP_X_FORWARDED_PROTO']) === 'https');

        session_set_cookie_params([
            'lifetime' => (int)$this->config['lifetime'],
            'path' => $this->config['path'],
            'domain' => $this->config['domain'],
            'secure' => $isSecure,
            'httponly' => (bool)$this->config['httponly'],
            'samesite' => $this->config['samesite'],
        ]);

        session_start();
        $this->isStarted = true;

        // Initialize CSRF token if not set
        if (empty($_SESSION['csrf_token'])) {
            $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
        }

        // Track last activity
        $_SESSION['last_activity'] = $_SESSION['last_activity'] ?? time();
    }

    public function regenerate(): void
    {
        $this->start();
        session_regenerate_id(true);
        // Regenerate CSRF token on privilege change
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }

    public function destroy(): void
    {
        $this->start();
        $_SESSION = [];

        if (ini_get("session.use_cookies")) {
            $params = session_get_cookie_params();
            setcookie(
                session_name(),
                '',
                time() - 42000,
                $params["path"],
                $params["domain"],
                $params["secure"],
                $params["httponly"]
            );
        }

        session_destroy();
        $this->isStarted = false;
    }

    public function set(string $key, $value): void
    {
        $this->start();
        $_SESSION[$key] = $value;
    }

    public function get(string $key, $default = null)
    {
        $this->start();
        return $_SESSION[$key] ?? $default;
    }

    public function has(string $key): bool
    {
        $this->start();
        return isset($_SESSION[$key]);
    }

    public function getCsrfToken(): string
    {
        $this->start();
        return $_SESSION['csrf_token'] ?? '';
    }

    public function validateCsrfToken(?string $token): bool
    {
        $this->start();
        if (empty($token) || empty($_SESSION['csrf_token'])) {
            return false;
        }
        return hash_equals($_SESSION['csrf_token'], $token);
    }
}
