<?php
declare(strict_types=1);

namespace ONR\Services;

use ONR\Core\JsonStorage;

class AuditService
{
    private JsonStorage $storage;

    public function __construct(JsonStorage $storage)
    {
        $this->storage = $storage;
    }

    public function log(
        string $userId,
        string $userName,
        string $action,
        string $module,
        ?string $entityId,
        string $details,
        string $ipAddress = '127.0.0.1'
    ): void {
        try {
            $logItem = [
                'id' => 'log-' . bin2hex(random_bytes(4)) . '-' . time(),
                'userId' => $userId,
                'userName' => $userName,
                'action' => strtoupper($action),
                'module' => strtolower($module),
                'entityId' => $entityId,
                'entityName' => $details,
                'details' => $this->sanitizeDetails($details),
                'timestamp' => gmdate('Y-m-d\TH:i:s\Z'),
                'ipAddress' => $ipAddress
            ];

            $this->storage->createItem('audit', 'audit', $logItem);
        } catch (\Throwable $e) {
            // Fail safely: audit logging error should not break primary application transaction
            error_log("Failed to write audit log: " . $e->getMessage());
        }
    }

    public function getLogs(int $limit = 200, ?string $module = null, ?string $action = null): array
    {
        $logs = $this->storage->readData('audit', 'audit');
        if (!is_array($logs)) {
            return [];
        }

        $filtered = array_filter($logs, function ($l) use ($module, $action) {
            if ($module && isset($l['module']) && $l['module'] !== strtolower($module)) {
                return false;
            }
            if ($action && isset($l['action']) && $l['action'] !== strtoupper($action)) {
                return false;
            }
            return true;
        });

        return array_slice(array_values($filtered), 0, $limit);
    }

    private function escapeCsvField($val): string
    {
        $str = (string)($val ?? '');
        if (preg_match('/^[=+\-@\t\r]/', $str)) {
            return "'" . $str;
        }
        return $str;
    }

    public function exportCsv(): string
    {
        $logs = $this->storage->readData('audit', 'audit');
        if (!is_array($logs)) {
            $logs = [];
        }

        $output = fopen('php://temp', 'r+');
        fputcsv($output, ['Log ID', 'User ID', 'User Name', 'Action', 'Module', 'Entity ID', 'Details', 'Timestamp', 'IP Address']);

        foreach ($logs as $log) {
            fputcsv($output, [
                $this->escapeCsvField($log['id'] ?? ''),
                $this->escapeCsvField($log['userId'] ?? ''),
                $this->escapeCsvField($log['userName'] ?? ''),
                $this->escapeCsvField($log['action'] ?? ''),
                $this->escapeCsvField($log['module'] ?? ''),
                $this->escapeCsvField($log['entityId'] ?? ''),
                $this->escapeCsvField($log['details'] ?? ($log['entityName'] ?? '')),
                $this->escapeCsvField($log['timestamp'] ?? ''),
                $this->escapeCsvField($log['ipAddress'] ?? '')
            ]);
        }

        rewind($output);
        $csv = stream_get_contents($output);
        fclose($output);

        return $csv !== false ? $csv : '';
    }

    private function sanitizeDetails(string $text): string
    {
        // Strip common sensitive keywords
        $pattern = '/(password|token|secret|auth|bearer)\s*[:=]\s*[^\s,]+/i';
        return preg_replace($pattern, '$1: [REDACTED]', $text) ?? $text;
    }
}
