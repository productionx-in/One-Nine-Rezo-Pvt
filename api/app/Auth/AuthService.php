<?php
declare(strict_types=1);

namespace ONR\Auth;

use ONR\Core\JsonStorage;
use ONR\Services\AuditService;

class AuthService
{
    private JsonStorage $storage;
    private SessionManager $session;
    private AuditService $audit;
    private array $config;

    public function __construct(JsonStorage $storage, SessionManager $session, AuditService $audit, array $config = [])
    {
        $this->storage = $storage;
        $this->session = $session;
        $this->audit = $audit;
        $this->config = array_merge([
            'bcrypt_cost' => 12,
            'max_login_attempts' => 5,
            'lockout_seconds' => 900,
            'idle_timeout_seconds' => 7200,
        ], $config);
    }

    public function hashPassword(string $plainPassword): string
    {
        return password_hash($plainPassword, PASSWORD_BCRYPT, [
            'cost' => (int)$this->config['bcrypt_cost']
        ]);
    }

    public function authenticate(string $email, string $password, string $ipAddress): array
    {
        $email = trim(strtolower($email));

        // Check rate limiting
        $this->checkRateLimit($ipAddress);

        $users = $this->storage->readData('users', 'users');
        if (!is_array($users)) {
            $this->recordFailedAttempt($ipAddress);
            throw new \RuntimeException("User storage directory unavailable.");
        }

        $matchedUser = null;
        foreach ($users as $u) {
            if (isset($u['email']) && strtolower($u['email']) === $email) {
                $matchedUser = $u;
                break;
            }
        }

        // Timing-safe password verification
        $dummyHash = '$2y$12$DUMMYHASHFORCONSTANTTIMINGVERIFICATION999999999999999999999';
        $hashToVerify = $matchedUser['passwordHash'] ?? $dummyHash;
        $passwordValid = password_verify($password, $hashToVerify);

        if (!$matchedUser || !$passwordValid) {
            $this->recordFailedAttempt($ipAddress);
            $this->audit->log(
                'usr-anonymous',
                'Anonymous',
                'LOGIN',
                'auth',
                null,
                "Failed login attempt for email: {$email}",
                $ipAddress
            );
            throw new \InvalidArgumentException("Invalid email credentials or password.");
        }

        if (($matchedUser['status'] ?? 'active') !== 'active') {
            throw new \RuntimeException("This administrative account is suspended or inactive.");
        }

        // Clear failed attempts
        $this->clearRateLimit($ipAddress);

        // Regenerate session to prevent fixation
        $this->session->regenerate();

        // Populate session
        $this->session->set('user_id', $matchedUser['id']);
        $this->session->set('user_name', $matchedUser['name']);
        $this->session->set('user_email', $matchedUser['email']);
        $this->session->set('user_role', $matchedUser['role']);
        $this->session->set('last_activity', time());

        // Update user's lastLogin in storage
        try {
            $this->storage->updateItem('users', 'users', $matchedUser['id'], [
                'lastLogin' => gmdate('Y-m-d\TH:i:s\Z')
            ]);
        } catch (\Throwable $e) {
            // Non-critical if lastLogin update fails
        }

        // Audit log success
        $this->audit->log(
            $matchedUser['id'],
            $matchedUser['name'],
            'LOGIN',
            'auth',
            $matchedUser['id'],
            "Successful login via web console",
            $ipAddress
        );

        return $this->formatSafeUser($matchedUser);
    }

    public function getCurrentUser(): ?array
    {
        $this->session->start();
        $userId = $this->session->get('user_id');
        if (!$userId) {
            return null;
        }

        // Check idle timeout
        $lastActivity = (int)$this->session->get('last_activity', 0);
        $idleTimeout = (int)$this->config['idle_timeout_seconds'];
        if ($idleTimeout > 0 && (time() - $lastActivity) > $idleTimeout) {
            $this->logout();
            return null;
        }

        $this->session->set('last_activity', time());

        $users = $this->storage->readData('users', 'users');
        if (!is_array($users)) {
            return null;
        }

        foreach ($users as $u) {
            if (isset($u['id']) && $u['id'] === $userId && ($u['status'] ?? 'active') === 'active') {
                return $this->formatSafeUser($u);
            }
        }

        return null;
    }

    public function logout(?string $ipAddress = null): void
    {
        $user = $this->getCurrentUser();
        if ($user) {
            $this->audit->log(
                $user['id'],
                $user['name'],
                'LOGOUT',
                'auth',
                $user['id'],
                "User signed out from console",
                $ipAddress ?? '127.0.0.1'
            );
        }

        $this->session->destroy();
    }

    private function formatSafeUser(array $user): array
    {
        // Strip sensitive passwordHash
        unset($user['passwordHash']);
        return $user;
    }

    private function checkRateLimit(string $ip): void
    {
        $limits = $this->storage->readData('cache', 'rate_limits');
        $now = time();
        $lockouts = $limits['lockouts'] ?? [];

        if (isset($lockouts[$ip]) && (int)$lockouts[$ip] > $now) {
            $remaining = (int)$lockouts[$ip] - $now;
            throw new \RuntimeException("Too many failed login attempts. Please wait {$remaining} seconds before trying again.");
        }
    }

    private function recordFailedAttempt(string $ip): void
    {
        try {
            $limits = $this->storage->readData('cache', 'rate_limits');
            $now = time();
            $attempts = $limits['attempts'] ?? [];
            $lockouts = $limits['lockouts'] ?? [];

            $attempts[$ip] = ($attempts[$ip] ?? 0) + 1;

            if ($attempts[$ip] >= (int)$this->config['max_login_attempts']) {
                $lockouts[$ip] = $now + (int)$this->config['lockout_seconds'];
                unset($attempts[$ip]);
            }

            $this->storage->updateObject('cache', 'rate_limits', [
                'attempts' => $attempts,
                'lockouts' => $lockouts
            ]);
        } catch (\Throwable $e) {
            // Ignore rate limit write failure
        }
    }

    private function clearRateLimit(string $ip): void
    {
        try {
            $limits = $this->storage->readData('cache', 'rate_limits');
            $attempts = $limits['attempts'] ?? [];
            $lockouts = $limits['lockouts'] ?? [];

            unset($attempts[$ip], $lockouts[$ip]);

            $this->storage->updateObject('cache', 'rate_limits', [
                'attempts' => $attempts,
                'lockouts' => $lockouts
            ]);
        } catch (\Throwable $e) {
            // Ignore
        }
    }
}
