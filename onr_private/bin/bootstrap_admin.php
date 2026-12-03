<?php
declare(strict_types=1);

/**
 * One Nine Rezo CMS — Production Administrator Bootstrap CLI
 *
 * This command-line utility securely creates or resets the initial
 * Administrator credentials directly into the private JSON storage engine.
 *
 * Usage:
 *   php onr_private/bin/bootstrap_admin.php
 *   php onr_private/bin/bootstrap_admin.php --name="Admin" --email="admin@example.com" --password="StrongPassword123!"
 */

if (php_sapi_name() !== 'cli') {
    http_response_code(403);
    die("Forbidden: This utility can only be executed via the command line (cPanel Terminal or SSH).\n");
}

echo "\n====================================================================\n";
echo " ONE NINE REZO CMS — SECURE ADMINISTRATOR BOOTSTRAP UTILITY\n";
echo "====================================================================\n\n";

$privateDir = dirname(__DIR__);
$configPath = $privateDir . '/config/app.php';
$storagePath = $privateDir . '/storage';

if (!file_exists($storagePath)) {
    die("Error: Storage directory not found at {$storagePath}\n");
}

// Parse CLI flags or interactive input
$options = getopt('', ['name:', 'email:', 'password:', 'role:']);

$name = $options['name'] ?? null;
$email = $options['email'] ?? null;
$password = $options['password'] ?? null;
$role = $options['role'] ?? 'Administrator';

if (!$name) {
    echo "Enter Administrator Full Name: ";
    $name = trim((string)fgets(STDIN));
}

if (!$email) {
    echo "Enter Corporate Email Address: ";
    $email = trim(strtolower((string)fgets(STDIN)));
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    die("\nError: Invalid email address format: '{$email}'.\n\n");
}

if (!$password) {
    echo "Enter Strong Password (min 10 characters): ";
    $password = trim((string)fgets(STDIN));
}

if (strlen($password) < 10) {
    die("\nError: Password must be at least 10 characters for administrative accounts.\n\n");
}

// Generate secure Bcrypt hash with cost 12
$passwordHash = password_hash($password, PASSWORD_BCRYPT, ['cost' => 12]);

$usersDir = $storagePath . '/users';
if (!is_dir($usersDir)) {
    mkdir($usersDir, 0750, true);
}

$usersFile = $usersDir . '/users.json';
$lockFile = $usersDir . '/users.json.lock';

// Open stable lock file with exclusive lock
$lockHandle = fopen($lockFile, 'c+');
if (!$lockHandle || !flock($lockHandle, LOCK_EX)) {
    die("\nError: Could not obtain exclusive lock on {$lockFile}.\n\n");
}

try {
    $envelope = [
        '_schemaVersion' => '1.0.0',
        '_collection' => 'users',
        '_revision' => 1,
        '_lastModified' => gmdate('Y-m-d\TH:i:s\Z'),
        'data' => []
    ];

    if (file_exists($usersFile)) {
        $raw = file_get_contents($usersFile);
        $decoded = json_decode($raw, true);
        if (is_array($decoded) && isset($decoded['data']) && is_array($decoded['data'])) {
            $envelope = $decoded;
        }
    }

    $users = $envelope['data'];
    $existingIndex = -1;

    foreach ($users as $idx => $user) {
        if (isset($user['email']) && strtolower($user['email']) === $email) {
            $existingIndex = $idx;
            break;
        }
    }

    $now = gmdate('Y-m-d\TH:i:s\Z');

    if ($existingIndex >= 0) {
        $users[$existingIndex]['name'] = $name;
        $users[$existingIndex]['role'] = $role;
        $users[$existingIndex]['status'] = 'active';
        $users[$existingIndex]['passwordHash'] = $passwordHash;
        $users[$existingIndex]['updatedAt'] = $now;
        echo "\n✓ Existing account for '{$email}' was updated with new credentials.\n";
    } else {
        $userId = 'usr-' . bin2hex(random_bytes(4));
        $users[] = [
            'id' => $userId,
            'name' => $name,
            'email' => $email,
            'role' => $role,
            'avatarUrl' => '',
            'lastLogin' => 'Never',
            'status' => 'active',
            'createdAt' => $now,
            'passwordHash' => $passwordHash,
            'updatedAt' => $now
        ];
        echo "\n✓ New {$role} account '{$email}' created successfully!\n";
    }

    $envelope['data'] = $users;
    $envelope['_revision'] = (int)($envelope['_revision'] ?? 0) + 1;
    $envelope['_lastModified'] = $now;

    // Atomic replacement
    $tempFile = $usersFile . '.' . bin2hex(random_bytes(4)) . '.tmp';
    $jsonContent = json_encode($envelope, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    file_put_contents($tempFile, $jsonContent, LOCK_EX);
    chmod($tempFile, 0640);

    if (!rename($tempFile, $usersFile)) {
        unlink($tempFile);
        throw new \RuntimeException("Failed to atomically replace {$usersFile}");
    }

    // Append to audit trail if available
    $auditDir = $storagePath . '/audit';
    $auditFile = $auditDir . '/audit.json';
    if (file_exists($auditFile)) {
        try {
            $rawAudit = file_get_contents($auditFile);
            $auditEnv = json_decode($rawAudit, true);
            if (is_array($auditEnv) && isset($auditEnv['data']) && is_array($auditEnv['data'])) {
                $auditEnv['data'][] = [
                    'id' => 'aud-' . bin2hex(random_bytes(6)),
                    'userId' => 'cli-bootstrap',
                    'userName' => 'cPanel Terminal CLI',
                    'action' => $existingIndex >= 0 ? 'UPDATE' : 'CREATE',
                    'entityType' => 'users',
                    'entityId' => $email,
                    'details' => "Bootstrapped {$role} account: {$email}",
                    'ipAddress' => '127.0.0.1',
                    'createdAt' => $now
                ];
                $auditEnv['_revision'] = (int)($auditEnv['_revision'] ?? 0) + 1;
                $auditEnv['_lastModified'] = $now;
                file_put_contents($auditFile, json_encode($auditEnv, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));
            }
        } catch (\Throwable $e) {}
    }

    echo "====================================================================\n";
    echo " STATUS: READY FOR LOGIN\n";
    echo " URL   : https://oneninerezo.com/admin/\n";
    echo " Email : {$email}\n";
    echo " Role  : {$role}\n";
    echo "====================================================================\n\n";

} finally {
    flock($lockHandle, LOCK_UN);
    fclose($lockHandle);
}
