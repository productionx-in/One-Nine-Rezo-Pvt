<?php
declare(strict_types=1);

namespace ONR\Middleware;

use ONR\Core\App;
use ONR\Core\Request;
use ONR\Core\Response;

class AuthenticationMiddleware
{
    public function __invoke(Request $request, Response $response, array $params = []): bool
    {
        $app = App::getInstance();
        $user = $app->getAuth()->getCurrentUser();

        if (!$user) {
            $response->unauthorized('Administrative authentication required to access this endpoint.')->send();
            return false;
        }

        return true;
    }
}
