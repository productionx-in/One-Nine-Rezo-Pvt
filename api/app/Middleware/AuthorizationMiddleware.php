<?php
declare(strict_types=1);

namespace ONR\Middleware;

use ONR\Core\App;
use ONR\Core\Request;
use ONR\Core\Response;

class AuthorizationMiddleware
{
    private array $allowedRoles;

    public function __construct(array $allowedRoles = ['Administrator'])
    {
        $this->allowedRoles = $allowedRoles;
    }

    public function __invoke(Request $request, Response $response, array $params = []): bool
    {
        $app = App::getInstance();
        $user = $app->getAuth()->getCurrentUser();

        if (!$user) {
            $response->unauthorized('Authentication required.')->send();
            return false;
        }

        $userRole = $user['role'] ?? 'Editor';

        if (!in_array($userRole, $this->allowedRoles, true)) {
            $response->forbidden("Role '{$userRole}' is not permitted to perform this operation.")->send();
            return false;
        }

        return true;
    }
}
