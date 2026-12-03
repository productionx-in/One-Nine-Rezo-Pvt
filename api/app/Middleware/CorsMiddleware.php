<?php
declare(strict_types=1);

namespace ONR\Middleware;

use ONR\Core\Request;
use ONR\Core\Response;

class CorsMiddleware
{
    private array $allowedOrigins;
    private array $allowedMethods;
    private array $allowedHeaders;
    private bool $allowCredentials;
    private int $maxAge;

    public function __construct(array $config = [])
    {
        $this->allowedOrigins = $config['allowed_origins'] ?? [
            'http://localhost:3000',
            'http://localhost:5173',
            'http://127.0.0.1:3000',
            'http://127.0.0.1:5173',
            'https://oneninerezo.com',
            'https://www.oneninerezo.com'
        ];
        $this->allowedMethods = $config['allowed_methods'] ?? ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'];
        $this->allowedHeaders = $config['allowed_headers'] ?? ['Content-Type', 'Authorization', 'X-Requested-With', 'X-CSRF-Token'];
        $this->allowCredentials = $config['allow_credentials'] ?? true;
        $this->maxAge = $config['max_age'] ?? 86400;
    }

    public function __invoke(Request $request, Response $response): bool
    {
        $origin = $request->getHeader('origin');

        if ($origin !== null) {
            $isAllowed = in_array(rtrim($origin, '/'), array_map(fn($o) => rtrim($o, '/'), $this->allowedOrigins), true);

            if ($isAllowed) {
                $response->setHeader('Access-Control-Allow-Origin', $origin);
                if ($this->allowCredentials) {
                    $response->setHeader('Access-Control-Allow-Credentials', 'true');
                }
                $response->setHeader('Access-Control-Allow-Methods', implode(', ', $this->allowedMethods));
                $response->setHeader('Access-Control-Allow-Headers', implode(', ', $this->allowedHeaders));
                $response->setHeader('Access-Control-Max-Age', (string)$this->maxAge);
                $response->setHeader('Vary', 'Origin');
            }
        }

        if ($request->getMethod() === 'OPTIONS') {
            $response->setStatusCode(204)->send();
            return false;
        }

        return true;
    }
}
