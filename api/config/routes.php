<?php
declare(strict_types=1);

use ONR\Core\App;
use ONR\Controllers\HealthController;
use ONR\Controllers\AuthController;
use ONR\Controllers\ContentController;
use ONR\Controllers\PublicContentController;
use ONR\Controllers\ProjectController;
use ONR\Controllers\ArticleController;
use ONR\Controllers\NewsController;
use ONR\Controllers\MediaController;
use ONR\Controllers\FaqController;
use ONR\Controllers\EnquiryController;
use ONR\Controllers\SettingsController;
use ONR\Controllers\SeoController;
use ONR\Controllers\BackupController;
use ONR\Controllers\AuditController;
use ONR\Controllers\UserController;
use ONR\Middleware\CorsMiddleware;
use ONR\Middleware\AuthenticationMiddleware;
use ONR\Middleware\AuthorizationMiddleware;
use ONR\Middleware\CsrfMiddleware;

return function (App $app) {
    $router = $app->getRouter();
    $config = $app->getConfig();

    // 1. Global Middleware (CORS)
    $router->addGlobalMiddleware(new CorsMiddleware($config['cors'] ?? []));

    // Middleware instances
    $authMw = new AuthenticationMiddleware();
    $csrfMw = new CsrfMiddleware();
    $adminOnlyMw = new AuthorizationMiddleware(['Administrator']);

    // 2. Health & Diagnostic Endpoints (Public)
    $healthCtrl = new HealthController();
    $router->get('/health', [$healthCtrl, 'check']);

    // 3. Public SEO Endpoints
    $seoCtrl = new SeoController();
    $router->get('/sitemap.xml', [$seoCtrl, 'generateSitemapXml']);
    $router->get('/robots.txt', [$seoCtrl, 'getRobotsTxt']);
    $router->get('/public/seo', [$seoCtrl, 'getMetadata']);

    // 4. Public Form Submissions
    $enquiryCtrl = new EnquiryController();
    $router->post('/enquiries/submit', [$enquiryCtrl, 'submit']);

    // 4b. Public Content Feeds (Unauthenticated read-only for public website)
    $pubCtrl = new PublicContentController();
    $router->get('/public/projects', [$pubCtrl, 'getProjects']);
    $router->get('/public/blogs', [$pubCtrl, 'getArticles']);
    $router->get('/public/news', [$pubCtrl, 'getNews']);
    $router->get('/public/media', [$pubCtrl, 'getMedia']);
    $router->get('/public/faqs', [$pubCtrl, 'getFaqs']);
    $router->get('/public/settings', [$pubCtrl, 'getSettings']);
    $router->get('/public/content/:id', [$pubCtrl, 'getPage']);

    // 5. Authentication Endpoints
    $authCtrl = new AuthController();
    $router->post('/auth/login', [$authCtrl, 'login']);
    $router->post('/auth/logout', [$authCtrl, 'logout'], [$authMw]);
    $router->get('/auth/csrf', [$authCtrl, 'csrf']);
    $router->get('/auth/me', [$authCtrl, 'me'], [$authMw]);

    // 6. Generic Content Endpoints (Auth Required)
    $contentCtrl = new ContentController();
    $router->get('/content/:type', [$contentCtrl, 'list'], [$authMw]);
    $router->get('/content/:type/:id', [$contentCtrl, 'get'], [$authMw]);
    $router->post('/content/:type', [$contentCtrl, 'create'], [$authMw, $csrfMw]);
    $router->put('/content/:type/:id', [$contentCtrl, 'update'], [$authMw, $csrfMw]);
    $router->delete('/content/:type/:id', [$contentCtrl, 'delete'], [$authMw, $csrfMw]);

    // 7. Dedicated Project Endpoints
    $projectCtrl = new ProjectController();
    $router->get('/projects', [$projectCtrl, 'list'], [$authMw]);
    $router->get('/projects/:id', [$projectCtrl, 'get'], [$authMw]);
    $router->post('/projects', [$projectCtrl, 'create'], [$authMw, $csrfMw]);
    $router->put('/projects/:id', [$projectCtrl, 'update'], [$authMw, $csrfMw]);
    $router->delete('/projects/:id', [$projectCtrl, 'delete'], [$authMw, $csrfMw]);

    // 8. Dedicated Blog & Article Endpoints
    $articleCtrl = new ArticleController();
    $router->get('/blogs', [$articleCtrl, 'list'], [$authMw]);
    $router->get('/blogs/:id', [$articleCtrl, 'get'], [$authMw]);
    $router->post('/blogs', [$articleCtrl, 'create'], [$authMw, $csrfMw]);
    $router->put('/blogs/:id', [$articleCtrl, 'update'], [$authMw, $csrfMw]);
    $router->delete('/blogs/:id', [$articleCtrl, 'delete'], [$authMw, $csrfMw]);

    // 9. Dedicated Hyderabad Market News Endpoints
    $newsCtrl = new NewsController();
    $router->get('/news', [$newsCtrl, 'list'], [$authMw]);
    $router->get('/news/:id', [$newsCtrl, 'get'], [$authMw]);
    $router->post('/news', [$newsCtrl, 'create'], [$authMw, $csrfMw]);
    $router->put('/news/:id', [$newsCtrl, 'update'], [$authMw, $csrfMw]);
    $router->delete('/news/:id', [$newsCtrl, 'delete'], [$authMw, $csrfMw]);

    // 10. Dedicated Media Library & Coverage Endpoints
    $mediaCtrl = new MediaController();
    $router->get('/media', [$mediaCtrl, 'listAssets'], [$authMw]);
    $router->post('/media/upload', [$mediaCtrl, 'uploadAsset'], [$authMw, $csrfMw]);
    $router->put('/media/:id', [$mediaCtrl, 'updateAssetAlt'], [$authMw, $csrfMw]);
    $router->delete('/media/:id', [$mediaCtrl, 'deleteAsset'], [$authMw, $csrfMw]);
    $router->get('/media/features', [$mediaCtrl, 'listFeatures'], [$authMw]);
    $router->post('/media/features', [$mediaCtrl, 'createFeature'], [$authMw, $csrfMw]);
    $router->put('/media/features/:id', [$mediaCtrl, 'updateFeature'], [$authMw, $csrfMw]);
    $router->delete('/media/features/:id', [$mediaCtrl, 'deleteFeature'], [$authMw, $csrfMw]);

    // 11. Dedicated FAQ Endpoints
    $faqCtrl = new FaqController();
    $router->get('/faqs', [$faqCtrl, 'list'], [$authMw]);
    $router->get('/faqs/:id', [$faqCtrl, 'get'], [$authMw]);
    $router->post('/faqs', [$faqCtrl, 'create'], [$authMw, $csrfMw]);
    $router->put('/faqs/reorder', [$faqCtrl, 'reorder'], [$authMw, $csrfMw]);
    $router->put('/faqs/:id', [$faqCtrl, 'update'], [$authMw, $csrfMw]);
    $router->delete('/faqs/:id', [$faqCtrl, 'delete'], [$authMw, $csrfMw]);

    // 12. Administrative Enquiry Management
    $router->get('/enquiries', [$enquiryCtrl, 'list'], [$authMw]);
    $router->get('/enquiries/:id', [$enquiryCtrl, 'get'], [$authMw]);
    $router->post('/enquiries/:id/notes', [$enquiryCtrl, 'addNote'], [$authMw, $csrfMw]);
    $router->put('/enquiries/:id', [$enquiryCtrl, 'update'], [$authMw, $csrfMw]);
    $router->delete('/enquiries/:id', [$enquiryCtrl, 'delete'], [$authMw, $csrfMw]);

    // 13. SEO Suite Endpoints
    $router->get('/seo/metadata', [$seoCtrl, 'getMetadata'], [$authMw]);
    $router->put('/seo/metadata', [$seoCtrl, 'updateMetadata'], [$authMw, $csrfMw]);
    $router->get('/seo/redirects', [$seoCtrl, 'getRedirects'], [$authMw]);
    $router->post('/seo/redirects', [$seoCtrl, 'addRedirect'], [$authMw, $adminOnlyMw, $csrfMw]);
    $router->put('/seo/redirects/:id', [$seoCtrl, 'updateRedirect'], [$authMw, $adminOnlyMw, $csrfMw]);
    $router->delete('/seo/redirects/:id', [$seoCtrl, 'deleteRedirect'], [$authMw, $adminOnlyMw, $csrfMw]);

    // 14. Website Global Settings
    $settingsCtrl = new SettingsController();
    $router->get('/settings', [$settingsCtrl, 'get'], [$authMw]);
    $router->put('/settings', [$settingsCtrl, 'update'], [$authMw, $adminOnlyMw, $csrfMw]);

    // 15. User Management (Administrator Only)
    $userCtrl = new UserController();
    $router->get('/users', [$userCtrl, 'list'], [$authMw, $adminOnlyMw]);
    $router->post('/users', [$userCtrl, 'create'], [$authMw, $adminOnlyMw, $csrfMw]);
    $router->put('/users/:id', [$userCtrl, 'update'], [$authMw, $adminOnlyMw, $csrfMw]);
    $router->delete('/users/:id', [$userCtrl, 'delete'], [$authMw, $adminOnlyMw, $csrfMw]);

    // 16. Audit Trail (Administrator Only)
    $auditCtrl = new AuditController();
    $router->get('/audit', [$auditCtrl, 'list'], [$authMw, $adminOnlyMw]);
    $router->get('/audit/export', [$auditCtrl, 'export'], [$authMw, $adminOnlyMw]);

    // 17. Backup & Disaster Recovery (Administrator Only)
    $backupCtrl = new BackupController();
    $router->get('/backups', [$backupCtrl, 'list'], [$authMw, $adminOnlyMw]);
    $router->post('/backups', [$backupCtrl, 'create'], [$authMw, $adminOnlyMw, $csrfMw]);
    $router->get('/backups/download/:id', [$backupCtrl, 'download'], [$authMw, $adminOnlyMw]);
    $router->post('/backups/restore', [$backupCtrl, 'restore'], [$authMw, $adminOnlyMw, $csrfMw]);
};
