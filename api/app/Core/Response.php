<?php
declare(strict_types=1);

namespace ONR\Core;

class Response
{
    private int $statusCode = 200;
    private array $headers = [];
    private ?string $body = null;

    public function setStatusCode(int $code): self
    {
        $this->statusCode = $code;
        return $this;
    }

    public function getStatusCode(): int
    {
        return $this->statusCode;
    }

    public function setHeader(string $name, string $value): self
    {
        $this->headers[$name] = $value;
        return $this;
    }

    public function raw(string $content, string $contentType = 'text/plain; charset=utf-8', int $statusCode = 200): self
    {
        $this->statusCode = $statusCode;
        $this->setHeader('Content-Type', $contentType);
        $this->body = $content;
        return $this;
    }

    public function json(array $payload, int $statusCode = 200): self
    {
        $this->statusCode = $statusCode;
        $this->setHeader('Content-Type', 'application/json; charset=utf-8');
        $this->setHeader('X-Content-Type-Options', 'nosniff');
        $this->setHeader('X-Frame-Options', 'DENY');

        try {
            $this->body = json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
        } catch (\JsonException $e) {
            $this->statusCode = 500;
            $this->body = '{"success":false,"message":"Failed to serialize response","errors":{"code":"JSON_ENCODE_ERROR"}}';
        }

        return $this;
    }

    public function success($data = null, string $message = 'Operation completed successfully', int $statusCode = 200, array $meta = []): self
    {
        $payload = [
            'success' => true,
            'message' => $message,
            'data' => $data,
            'meta' => array_merge([
                'timestamp' => gmdate('Y-m-d\TH:i:s\Z'),
                'version' => '1.0.0'
            ], $meta)
        ];

        return $this->json($payload, $statusCode);
    }

    public function error(string $message = 'Unable to complete the request', string $errorCode = 'BAD_REQUEST', int $statusCode = 400, array $details = []): self
    {
        $errorPayload = [
            'code' => $errorCode,
            'message' => $message
        ];

        if (!empty($details)) {
            $errorPayload['details'] = $details;
        }

        $payload = [
            'success' => false,
            'message' => $message,
            'errors' => $errorPayload,
            'meta' => [
                'timestamp' => gmdate('Y-m-d\TH:i:s\Z'),
                'version' => '1.0.0'
            ]
        ];

        return $this->json($payload, $statusCode);
    }

    public function unauthorized(string $message = 'Authentication required'): self
    {
        return $this->error($message, 'UNAUTHORIZED', 401);
    }

    public function forbidden(string $message = 'Insufficient permissions'): self
    {
        return $this->error($message, 'FORBIDDEN', 403);
    }

    public function notFound(string $message = 'Resource not found'): self
    {
        return $this->error($message, 'NOT_FOUND', 404);
    }

    public function conflict(string $message = 'Conflict detected: data was modified by another administrator'): self
    {
        return $this->error($message, 'CONCURRENCY_CONFLICT', 409);
    }

    public function serverError(string $message = 'Internal server error'): self
    {
        return $this->error($message, 'INTERNAL_SERVER_ERROR', 500);
    }

    public function send(): void
    {
        if (!headers_sent()) {
            http_response_code($this->statusCode);
            foreach ($this->headers as $name => $value) {
                header("{$name}: {$value}");
            }
        }

        echo $this->body ?? '';
        exit(0);
    }
}
