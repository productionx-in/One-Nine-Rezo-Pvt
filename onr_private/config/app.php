<?php
declare(strict_types=1);

return [
    'app' => [
        'name' => 'One Nine Rezo CMS API',
        'version' => '1.0.0',
        'env' => 'development', // 'development' or 'production'
        'debug' => true,
        'baseUrl' => 'https://oneninerezo.com',
        'timezone' => 'Asia/Kolkata',
    ],

    'storage' => [
        'base_path' => dirname(__DIR__) . '/storage',
        'content_path' => dirname(__DIR__) . '/storage/content',
        'seo_path' => dirname(__DIR__) . '/storage/seo',
        'users_path' => dirname(__DIR__) . '/storage/users',
        'audit_path' => dirname(__DIR__) . '/storage/audit',
        'backups_path' => dirname(__DIR__) . '/storage/backups',
        'auto_backups_path' => dirname(__DIR__) . '/storage/backups/auto',
        'cache_path' => dirname(__DIR__) . '/storage/cache',
        'max_auto_backups' => 50,
    ],

    'cors' => [
        'allowed_origins' => [
            'http://localhost:3000',
            'http://localhost:5173',
            'http://127.0.0.1:3000',
            'http://127.0.0.1:5173',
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
        'lifetime' => 86400, // 24 hours
        'path' => '/',
        'domain' => '',
        'secure' => false, // Set to true in production over HTTPS
        'httponly' => true,
        'samesite' => 'Lax',
    ],

    'auth' => [
        'bcrypt_cost' => 12,
        'max_login_attempts' => 5,
        'lockout_seconds' => 900, // 15 minutes
        'idle_timeout_seconds' => 7200, // 2 hours
    ],
];
