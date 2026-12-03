<?php
declare(strict_types=1);

namespace ONR\Controllers;

use ONR\Core\App;
use ONR\Core\Request;
use ONR\Core\Response;

class AuthController
{
    public function login(Request $request, Response $response): void
    {
        $email = (string)$request->get('email', '');
        $password = (string)$request->get('password', '');

        if (empty($email) || empty($password)) {
            $response->error('Email and password are required.', 'VALIDATION_ERROR', 400)->send();
            return;
        }

        $app = App::getInstance();
        $auth = $app->getAuth();
        $session = $app->getSession();

        try {
            $user = $auth->authenticate($email, $password, $request->getClientIp());
            $csrfToken = $session->getCsrfToken();

            $response->success([
                'user' => $user,
                'csrfToken' => $csrfToken
            ], 'Authentication successful.')->send();
        } catch (\InvalidArgumentException $e) {
            $response->error($e->getMessage(), 'INVALID_CREDENTIALS', 401)->send();
        } catch (\RuntimeException $e) {
            $response->error($e->getMessage(), 'AUTH_LOCKED', 429)->send();
        }
    }

    public function logout(Request $request, Response $response): void
    {
        $app = App::getInstance();
        $app->getAuth()->logout($request->getClientIp());
        $response->success(null, 'Successfully logged out.')->send();
    }

    public function me(Request $request, Response $response): void
    {
        $app = App::getInstance();
        $user = $app->getAuth()->getCurrentUser();

        if (!$user) {
            $response->unauthorized('No active administrative session.')->send();
            return;
        }

        $session = $app->getSession();
        $response->success([
            'user' => $user,
            'csrfToken' => $session->getCsrfToken()
        ], 'Active session verified.')->send();
    }

    public function csrf(Request $request, Response $response): void
    {
        $app = App::getInstance();
        $session = $app->getSession();
        $response->success([
            'csrfToken' => $session->getCsrfToken()
        ], 'CSRF token retrieved.')->send();
    }
}
