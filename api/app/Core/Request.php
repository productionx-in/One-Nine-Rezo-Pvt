<?php
declare(strict_types=1);

namespace ONR\Core;

class Request
{
    private string $method;
    private string $uri;
    private string $path;
    private array $queryParams;
    private array $headers;
    private ?array $jsonBody = null;
    private array $cookies;

    public function __construct()
    {
        $this->method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
        $this->uri = $_SERVER['REQUEST_URI'] ?? '/';
        $this->queryParams = $_GET;
        $this->cookies = $_COOKIE;
        $this->headers = $this->parseHeaders();
        $this->path = $this->parsePath();
        $this->parseBody();
    }

    private function parseHeaders(): array
    {
        $headers = [];
        foreach ($_SERVER as $key => $value) {
            if (str_starts_with($key, 'HTTP_')) {
                $headerName = strtolower(str_replace('_', '-', substr($key, 5)));
                $headers[$headerName] = $value;
            } elseif (in_array($key, ['CONTENT_TYPE', 'CONTENT_LENGTH', 'CONTENT_MD5'], true)) {
                $headerName = strtolower(str_replace('_', '-', $key));
                $headers[$headerName] = $value;
            }
        }
        return $headers;
    }

    private function parsePath(): string
    {
        $urlParts = parse_url($this->uri);
        $path = $urlParts['path'] ?? '/';
        
        // Remove duplicate slashes
        $path = preg_replace('#/+#', '/', $path);
        
        // Ensure path starts with slash
        if (!str_starts_with($path, '/')) {
            $path = '/' . $path;
        }

        return $path;
    }

    private function parseBody(): void
    {
        $contentType = $this->headers['content-type'] ?? '';
        if (str_contains(strtolower($contentType), 'application/json')) {
            $raw = file_get_contents('php://input');
            if ($raw !== false && trim($raw) !== '') {
                try {
                    $decoded = json_decode($raw, true, 512, JSON_THROW_ON_ERROR);
                    if (is_array($decoded)) {
                        $this->jsonBody = $decoded;
                    }
                } catch (\JsonException $e) {
                    $this->jsonBody = null;
                }
            }
        } elseif ($this->method === 'POST') {
            $this->jsonBody = $_POST;
        }
    }

    public function getMethod(): string
    {
        return $this->method;
    }

    public function getPath(): string
    {
        return $this->path;
    }

    public function getHeader(string $name, ?string $default = null): ?string
    {
        return $this->headers[strtolower($name)] ?? $default;
    }

    public function getHeaders(): array
    {
        return $this->headers;
    }

    public function getBody(): ?array
    {
        return $this->jsonBody;
    }

    public function get(string $key, $default = null)
    {
        return $this->jsonBody[$key] ?? $this->queryParams[$key] ?? $default;
    }

    public function getQueryParams(): array
    {
        return $this->queryParams;
    }

    public function getQuery(string $key, $default = null)
    {
        return $this->queryParams[$key] ?? $default;
    }

    public function getCookie(string $name, ?string $default = null): ?string
    {
        return $this->cookies[$name] ?? $default;
    }

    public function getClientIp(): string
    {
        $ip = $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';
        // Sanitize IP
        return filter_var($ip, FILTER_VALIDATE_IP) ? $ip : '127.0.0.1';
    }

    public function getCsrfToken(): ?string
    {
        return $this->getHeader('x-csrf-token') ?? $this->get('_csrf_token');
    }
}
