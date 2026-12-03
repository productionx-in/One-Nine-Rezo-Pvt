<?php
declare(strict_types=1);

namespace ONR\Core;

class Router
{
    private array $routes = [];
    private array $globalMiddleware = [];

    public function addGlobalMiddleware(callable $middleware): void
    {
        $this->globalMiddleware[] = $middleware;
    }

    public function addRoute(string $method, string $path, $handler, array $middleware = []): void
    {
        $this->routes[] = [
            'method' => strtoupper($method),
            'pattern' => $this->convertPathToRegex($path),
            'originalPath' => $path,
            'paramNames' => $this->extractParamNames($path),
            'handler' => $handler,
            'middleware' => $middleware,
        ];
    }

    public function get(string $path, $handler, array $middleware = []): void
    {
        $this->addRoute('GET', $path, $handler, $middleware);
    }

    public function post(string $path, $handler, array $middleware = []): void
    {
        $this->addRoute('POST', $path, $handler, $middleware);
    }

    public function put(string $path, $handler, array $middleware = []): void
    {
        $this->addRoute('PUT', $path, $handler, $middleware);
    }

    public function delete(string $path, $handler, array $middleware = []): void
    {
        $this->addRoute('DELETE', $path, $handler, $middleware);
    }

    public function options(string $path, $handler, array $middleware = []): void
    {
        $this->addRoute('OPTIONS', $path, $handler, $middleware);
    }

    private function convertPathToRegex(string $path): string
    {
        // Replace :param with named subpatterns or capture groups
        $pattern = preg_replace('#:([a-zA-Z0-9_]+)#', '(?P<$1>[^/]+)', $path);
        return '#^' . $pattern . '$#';
    }

    private function extractParamNames(string $path): array
    {
        preg_match_all('#:([a-zA-Z0-9_]+)#', $path, $matches);
        return $matches[1] ?? [];
    }

    public function dispatch(Request $request, Response $response): void
    {
        $requestMethod = $request->getMethod();
        $requestPath = $request->getPath();

        // Strip prefix if needed (e.g. if script is under /api or subdirectory)
        // Normalize: if path starts with /api/, we match both with and without /api/
        $candidatePaths = [$requestPath];
        if (str_starts_with($requestPath, '/api/')) {
            $candidatePaths[] = substr($requestPath, 4); // without /api
        } else {
            $candidatePaths[] = '/api' . $requestPath;
        }

        $methodAllowed = false;

        // Run global middleware first
        foreach ($this->globalMiddleware as $mw) {
            $result = $mw($request, $response);
            if ($result === false) {
                return; // Middleware terminated response
            }
        }

        // Match routes
        foreach ($this->routes as $route) {
            foreach ($candidatePaths as $pathToCheck) {
                if (preg_match($route['pattern'], $pathToCheck, $matches)) {
                    if ($route['method'] !== $requestMethod && $requestMethod !== 'OPTIONS') {
                        $methodAllowed = true;
                        continue;
                    }

                    if ($requestMethod === 'OPTIONS') {
                        // Preflight request handled by CorsMiddleware
                        $response->setStatusCode(204)->send();
                        return;
                    }

                    // Extract named parameters
                    $params = [];
                    foreach ($route['paramNames'] as $paramName) {
                        $params[$paramName] = $matches[$paramName] ?? null;
                    }

                    // Run route-specific middleware
                    foreach ($route['middleware'] as $mw) {
                        $result = $mw($request, $response, $params);
                        if ($result === false) {
                            return; // Middleware terminated response
                        }
                    }

                    // Execute Handler
                    $this->executeHandler($route['handler'], $request, $response, $params);
                    return;
                }
            }
        }

        if ($methodAllowed) {
            $response->error('Method not allowed', 'METHOD_NOT_ALLOWED', 405)->send();
            return;
        }

        $response->notFound("Endpoint not found: {$requestMethod} {$requestPath}")->send();
    }

    private function executeHandler($handler, Request $request, Response $response, array $params): void
    {
        if (is_callable($handler)) {
            $handler($request, $response, $params);
            return;
        }

        if (is_array($handler) && count($handler) === 2) {
            [$class, $method] = $handler;
            if (is_string($class)) {
                $class = new $class();
            }
            if (method_exists($class, $method)) {
                $class->$method($request, $response, $params);
                return;
            }
        }

        throw new \RuntimeException("Invalid route handler configured.");
    }
}
