<?php
declare(strict_types=1);

namespace ONR\Middleware;

use ONR\Core\App;
use ONR\Core\Request;
use ONR\Core\Response;

class CsrfMiddleware
{
    private const SAFE_METHODS = ['GET', 'HEAD', 'OPTIONS'];

    public function __invoke(Request $request, Response $response, array $params = []): bool
    {
        if (in_array($request->getMethod(), self::SAFE_METHODS, true)) {
            return true;
        }

        $app = App::getInstance();
        $session = $app->getSession();
        $sessionToken = $session->getCsrfToken();
        $requestToken = $request->getCsrfToken();

        if (empty($sessionToken) || empty($requestToken) || !hash_equals($sessionToken, $requestToken)) {
            $response->error(
                'Invalid or missing CSRF security token. Please refresh or sign in again.',
                'CSRF_TOKEN_MISMATCH',
                403
            )->send();
            return false;
        }

        return true;
    }
}
