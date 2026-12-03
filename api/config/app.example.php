<?php
declare(strict_types=1);

return [
    'app' => [
        'name' => 'One Nine Rezo CMS API',
        'version' => '1.0.0',
        'env' => 'production',
        'debug' => false,
        'baseUrl' => 'https://oneninerezo.com',
        'timezone' => 'Asia/Kolkata',
    ],

    'storage' => [
        'base_path' => dirname(__DIR__, 2) . '/onr_private/storage',
        'content_path' => dirname(__DIR__, 2) . '/onr_private/storage/content',
        'seo_path' => dirname(__DIR__, 2) . '/onr_private/storage/seo',
        'users_path' => dirname(__DIR__, 2) . '/onr_private/storage/users',
        'audit_path' => dirname(__DIR__, 2) . '/onr_private/storage/audit',
        'backups_path' => dirname(__DIR__, 2) . '/onr_private/storage/backups',
        'auto_backups_path' => dirname(__DIR__, 2) . '/onr_private/storage/backups/auto',
        'cache_path' => dirname(__DIR__, 2) . '/onr_private/storage/cache',
        'max_auto_backups' => 50,
    ],

    'cors' => [
        'allowed_origins' => [
            'https://oneninerezo.com',
            'https://www.oneninerezo.com',
        ],
        'allowed_methods' => ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
        'allowed_headers' => ['Content-Type', 'Authorization', 'X-Requested-With', 'X-CSRF-Token'],
        'allow_credentials' => true,
        'max_age' => 86400,
    ],

    'session' => [
        'name' => 'ONR_SESSID',
        'lifetime' => 86400,
        'path' => '/',
        'domain' => '',
        'secure' => true,
        'httponly' => true,
        'samesite' => 'Lax',
    ],

    'auth' => [
        'bcrypt_cost' => 12,
        'max_login_attempts' => 5,
        'lockout_seconds' => 900,
        'idle_timeout_seconds' => 7200,
    ],
];
