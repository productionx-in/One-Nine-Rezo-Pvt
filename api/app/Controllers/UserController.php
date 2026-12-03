<?php
declare(strict_types=1);

namespace ONR\Controllers;

use ONR\Core\App;
use ONR\Core\Request;
use ONR\Core\Response;

class UserController
{
    public function list(Request $request, Response $response): void
    {
        $app = App::getInstance();
        $storage = $app->getStorage();
        $users = $storage->readData('users', 'users') ?: [];

        $safeUsers = array_map(function ($u) {
            unset($u['passwordHash']);
            return $u;
        }, $users);

        $response->success($safeUsers, 'Users retrieved.')->send();
    }

    public function create(Request $request, Response $response): void
    {
        $body = $request->getBody();
        if (!is_array($body) || empty($body['name']) || empty($body['email']) || empty($body['password'])) {
            $response->error('Name, email, and password are required.', 'VALIDATION_ERROR', 400)->send();
            return;
        }

        $app = App::getInstance();
        $storage = $app->getStorage();
        $auth = $app->getAuth();
        $currentUser = $auth->getCurrentUser();

        $email = trim(strtolower((string)$body['email']));
        $existing = $storage->readData('users', 'users') ?: [];
        foreach ($existing as $u) {
            if (isset($u['email']) && strtolower($u['email']) === $email) {
                $response->error("User with email {$email} already exists.", 'DUPLICATE_EMAIL', 409)->send();
                return;
            }
        }

        $newUser = [
            'id' => 'usr-' . bin2hex(random_bytes(4)),
            'name' => trim((string)$body['name']),
            'email' => $email,
            'role' => in_array($body['role'] ?? '', ['Administrator', 'Editor'], true) ? $body['role'] : 'Editor',
            'status' => in_array($body['status'] ?? '', ['active', 'suspended'], true) ? $body['status'] : 'active',
            'avatarUrl' => (string)($body['avatarUrl'] ?? ''),
            'lastLogin' => 'Never',
            'createdAt' => gmdate('Y-m-d\TH:i:s\Z'),
            'passwordHash' => $auth->hashPassword((string)$body['password'])
        ];

        $storage->createItem('users', 'users', $newUser);

        $app->getAudit()->log(
            $currentUser['id'] ?? 'usr-sys',
            $currentUser['name'] ?? 'System',
            'CREATE',
            'users',
            $newUser['id'],
            "Created user account {$newUser['email']} ({$newUser['role']})",
            $request->getClientIp()
        );

        unset($newUser['passwordHash']);
        $response->success($newUser, 'User created successfully.', 201)->send();
    }

    public function update(Request $request, Response $response, array $params): void
    {
        $id = $params['id'] ?? '';
        $body = $request->getBody();

        if (!is_array($body)) {
            $response->error('Payload must be a JSON object.', 'INVALID_PAYLOAD', 400)->send();
            return;
        }

        $app = App::getInstance();
        $storage = $app->getStorage();
        $auth = $app->getAuth();
        $currentUser = $auth->getCurrentUser();

        $user = $storage->getItem('users', 'users', $id);
        if (!$user) {
            $response->notFound("User '{$id}' not found.")->send();
            return;
        }

        $updates = [];
        if (!empty($body['name'])) $updates['name'] = trim((string)$body['name']);
        if (!empty($body['email'])) $updates['email'] = trim(strtolower((string)$body['email']));
        if (!empty($body['role']) && in_array($body['role'], ['Administrator', 'Editor'], true)) $updates['role'] = $body['role'];
        if (!empty($body['status']) && in_array($body['status'], ['active', 'suspended'], true)) $updates['status'] = $body['status'];
        if (!empty($body['password'])) $updates['passwordHash'] = $auth->hashPassword((string)$body['password']);
        if (isset($body['avatarUrl'])) $updates['avatarUrl'] = (string)$body['avatarUrl'];

        $updated = $storage->updateItem('users', 'users', $id, $updates);

        $app->getAudit()->log(
            $currentUser['id'] ?? 'usr-sys',
            $currentUser['name'] ?? 'System',
            'UPDATE',
            'users',
            $id,
            "Updated user {$user['email']}",
            $request->getClientIp()
        );

        unset($updated['passwordHash']);
        $response->success($updated, 'User updated.')->send();
    }

    public function delete(Request $request, Response $response, array $params): void
    {
        $id = $params['id'] ?? '';
        $app = App::getInstance();
        $storage = $app->getStorage();
        $auth = $app->getAuth();
        $currentUser = $auth->getCurrentUser();

        if ($currentUser && $currentUser['id'] === $id) {
            $response->error('Cannot delete your own active administrative account.', 'FORBIDDEN', 403)->send();
            return;
        }

        $user = $storage->getItem('users', 'users', $id);
        if (!$user) {
            $response->notFound("User '{$id}' not found.")->send();
            return;
        }

        // Count administrators
        $allUsers = $storage->readData('users', 'users') ?: [];
        $adminCount = count(array_filter($allUsers, fn($u) => ($u['role'] ?? '') === 'Administrator'));
        if (($user['role'] ?? '') === 'Administrator' && $adminCount <= 1) {
            $response->error('Cannot delete the last remaining Administrator account.', 'FORBIDDEN', 403)->send();
            return;
        }

        $storage->deleteItem('users', 'users', $id);

        $app->getAudit()->log(
            $currentUser['id'] ?? 'usr-sys',
            $currentUser['name'] ?? 'System',
            'DELETE',
            'users',
            $id,
            "Deleted user account {$user['email']}",
            $request->getClientIp()
        );

        $response->success(['id' => $id], 'User deleted.')->send();
    }
}
