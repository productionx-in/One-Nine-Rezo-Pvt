<?php
declare(strict_types=1);

namespace ONR\Controllers;

use ONR\Core\App;
use ONR\Core\Request;
use ONR\Core\Response;

class AuditController
{
    public function list(Request $request, Response $response): void
    {
        $app = App::getInstance();
        $module = $request->getQuery('module');
        $action = $request->getQuery('action');
        $limit = (int)$request->getQuery('limit', 200);

        $logs = $app->getAudit()->getLogs($limit, $module, $action);
        $response->success($logs, 'Audit logs retrieved.')->send();
    }

    public function export(Request $request, Response $response): void
    {
        $app = App::getInstance();
        $csv = $app->getAudit()->exportCsv();

        $filename = 'onr-audit-log-' . gmdate('Y-m-d') . '.csv';
        $response->raw($csv, 'text/csv; charset=utf-8')
            ->setHeader('Content-Disposition', "attachment; filename=\"{$filename}\"")
            ->send();
    }
}
