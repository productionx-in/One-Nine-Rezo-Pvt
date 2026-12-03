<?php
declare(strict_types=1);

namespace ONR\Controllers;

use ONR\Core\App;
use ONR\Core\Request;
use ONR\Core\Response;

class EnquiryController
{
    /**
     * PUBLIC LEAD SUBMISSION (No authentication required, rate-limited)
     */
    public function submit(Request $request, Response $response): void
    {
        $ip = $request->getClientIp();
        $app = App::getInstance();
        $storage = $app->getStorage();

        // Rate limiting for public form submissions (5 submissions per IP / hour)
        $rateLimits = $storage->readData('cache', 'rate_limits') ?: [];
        $formAttempts = $rateLimits['form_submissions'] ?? [];
        $now = time();

        $ipHistory = array_filter($formAttempts[$ip] ?? [], fn($ts) => ($now - $ts) < 3600);
        if (count($ipHistory) >= 5) {
            $response->error('Too many inquiry submissions from your IP. Please try again later.', 'RATE_LIMITED', 429)->send();
            return;
        }

        $body = $request->getBody();
        if (!is_array($body)) {
            $response->error('Invalid submission payload.', 'INVALID_PAYLOAD', 400)->send();
            return;
        }

        $clientName = trim((string)($body['clientName'] ?? $body['name'] ?? ''));
        $phone = trim((string)($body['phone'] ?? ''));
        $email = trim(strtolower((string)($body['email'] ?? '')));

        if (empty($clientName) || empty($phone)) {
            $response->error('Name and phone number are required.', 'VALIDATION_ERROR', 400)->send();
            return;
        }

        // Record submission
        $enquiry = [
            'id' => 'enq-' . bin2hex(random_bytes(4)),
            'clientName' => htmlspecialchars($clientName, ENT_QUOTES, 'UTF-8'),
            'phone' => htmlspecialchars($phone, ENT_QUOTES, 'UTF-8'),
            'email' => htmlspecialchars($email, ENT_QUOTES, 'UTF-8'),
            'enquiryType' => htmlspecialchars((string)($body['enquiryType'] ?? 'General Consultation'), ENT_QUOTES, 'UTF-8'),
            'projectOfInterest' => htmlspecialchars((string)($body['projectOfInterest'] ?? ''), ENT_QUOTES, 'UTF-8'),
            'budgetRange' => htmlspecialchars((string)($body['budgetRange'] ?? ''), ENT_QUOTES, 'UTF-8'),
            'preferredLocation' => htmlspecialchars((string)($body['preferredLocation'] ?? ''), ENT_QUOTES, 'UTF-8'),
            'message' => htmlspecialchars((string)($body['message'] ?? ''), ENT_QUOTES, 'UTF-8'),
            'sourcePage' => htmlspecialchars((string)($body['sourcePage'] ?? 'Website Form'), ENT_QUOTES, 'UTF-8'),
            'status' => 'new',
            'internalNotes' => [], // Never allowed from client
            'submittedAt' => gmdate('Y-m-d\TH:i:s\Z')
        ];

        $storage->createItem('content', 'enquiries', $enquiry);

        // Update rate limit cache
        $ipHistory[] = $now;
        $formAttempts[$ip] = $ipHistory;
        $rateLimits['form_submissions'] = $formAttempts;
        try {
            $storage->updateObject('cache', 'rate_limits', $rateLimits);
        } catch (\Throwable $e) {}

        // Audit log public submission
        $app->getAudit()->log(
            'public-visitor',
            'Website Visitor',
            'CREATE',
            'enquiries',
            $enquiry['id'],
            "New inquiry received from {$clientName} ({$phone})",
            $ip
        );

        $response->success([
            'id' => $enquiry['id'],
            'status' => 'received'
        ], 'Your inquiry has been successfully received. Our advisory team will contact you shortly.', 201)->send();
    }

    /**
     * ADMINISTRATIVE ENQUIRY LIST (Auth required)
     */
    public function list(Request $request, Response $response): void
    {
        $app = App::getInstance();
        $raw = $app->getStorage()->readRaw('content', 'enquiries');
        $enquiries = $raw['data'] ?? [];

        $status = (string)$request->getQuery('status', '');
        $search = strtolower(trim((string)$request->getQuery('search', '')));

        $filtered = array_filter($enquiries, function ($e) use ($status, $search) {
            if ($status !== '' && $status !== 'all' && ($e['status'] ?? '') !== $status) {
                return false;
            }
            if ($search !== '') {
                $name = strtolower($e['clientName'] ?? '');
                $phone = strtolower($e['phone'] ?? '');
                $email = strtolower($e['email'] ?? '');
                $proj = strtolower($e['projectOfInterest'] ?? '');
                if (!str_contains($name, $search) && !str_contains($phone, $search) && !str_contains($email, $search) && !str_contains($proj, $search)) {
                    return false;
                }
            }
            return true;
        });

        $page = max(1, (int)$request->getQuery('page', 1));
        $limit = max(1, min(100, (int)$request->getQuery('limit', 50)));
        $total = count($filtered);
        $sliced = array_slice(array_values($filtered), ($page - 1) * $limit, $limit);

        $response->success($sliced, 'Client inquiries retrieved.', 200, [
            'total' => $total,
            'page' => $page,
            'limit' => $limit,
            'revision' => $raw['_revision'],
            'lastModified' => $raw['_lastModified']
        ])->send();
    }

    /**
     * ADMINISTRATIVE ENQUIRY DETAIL
     */
    public function get(Request $request, Response $response, array $params): void
    {
        $id = $params['id'] ?? '';
        $app = App::getInstance();
        $enquiry = $app->getStorage()->getItem('content', 'enquiries', $id);

        if (!$enquiry) {
            $response->notFound("Inquiry '{$id}' not found.")->send();
            return;
        }

        $response->success($enquiry, 'Inquiry retrieved.')->send();
    }

    /**
     * ADMINISTRATIVE UPDATE (Status change & Internal notes thread)
     */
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
        $user = $app->getAuth()->getCurrentUser();
        $expectedRevision = $request->get('_revision') ? (int)$request->get('_revision') : null;

        $existing = $storage->getItem('content', 'enquiries', $id);
        if (!$existing) {
            $response->notFound("Inquiry '{$id}' not found.")->send();
            return;
        }

        $updates = [];
        if (!empty($body['status']) && in_array($body['status'], ['new', 'contacted', 'in_progress', 'closed'], true)) {
            $updates['status'] = $body['status'];
        }

        // Append new internal note if provided
        if (!empty($body['note']) && is_string($body['note'])) {
            $currentNotes = is_array($existing['internalNotes'] ?? null) ? $existing['internalNotes'] : [];
            $currentNotes[] = [
                'text' => trim($body['note']),
                'author' => $user['name'] ?? 'Admin',
                'timestamp' => gmdate('Y-m-d\TH:i:s\Z')
            ];
            $updates['internalNotes'] = $currentNotes;
        } elseif (isset($body['internalNotes']) && is_array($body['internalNotes'])) {
            $updates['internalNotes'] = $body['internalNotes'];
        }

        try {
            $updated = $storage->updateItem('content', 'enquiries', $id, $updates, $expectedRevision);

            $app->getAudit()->log(
                $user['id'] ?? 'usr-sys',
                $user['name'] ?? 'System',
                'UPDATE',
                'enquiries',
                $id,
                "Updated inquiry for {$existing['clientName']}",
                $request->getClientIp()
            );

            $response->success($updated, 'Inquiry record updated.')->send();
        } catch (\Throwable $e) {
            $response->serverError($e->getMessage())->send();
        }
    }

    public function addNote(Request $request, Response $response, array $params): void
    {
        $id = $params['id'] ?? '';
        $body = $request->getBody() ?: [];
        $noteText = trim((string)($body['note'] ?? $body['text'] ?? ''));

        if ($noteText === '') {
            $response->error('Note content is required.', 'VALIDATION_ERROR', 400)->send();
            return;
        }

        $app = App::getInstance();
        $storage = $app->getStorage();
        $user = $app->getAuth()->getCurrentUser();

        $existing = $storage->getItem('content', 'enquiries', $id);
        if (!$existing) {
            $response->notFound("Inquiry '{$id}' not found.")->send();
            return;
        }

        $currentNotes = is_array($existing['internalNotes'] ?? null) ? $existing['internalNotes'] : [];
        $currentNotes[] = [
            'text' => $noteText,
            'author' => $user['name'] ?? 'Admin',
            'timestamp' => gmdate('Y-m-d\TH:i:s\Z')
        ];

        try {
            $updated = $storage->updateItem('content', 'enquiries', $id, ['internalNotes' => $currentNotes]);

            $app->getAudit()->log(
                $user['id'] ?? 'usr-sys',
                $user['name'] ?? 'System',
                'UPDATE',
                'enquiries',
                $id,
                "Added internal note to lead for {$existing['clientName']}",
                $request->getClientIp()
            );

            $response->success($updated, 'Internal note appended.')->send();
        } catch (\Throwable $e) {
            $response->serverError($e->getMessage())->send();
        }
    }

    /**
     * ADMINISTRATIVE DELETE
     */
    public function delete(Request $request, Response $response, array $params): void
    {
        $id = $params['id'] ?? '';
        $app = App::getInstance();
        $storage = $app->getStorage();
        $user = $app->getAuth()->getCurrentUser();
        $expectedRevision = $request->get('_revision') ? (int)$request->get('_revision') : null;

        $existing = $storage->getItem('content', 'enquiries', $id);
        if (!$existing) {
            $response->notFound("Inquiry '{$id}' not found.")->send();
            return;
        }

        $deleted = $storage->deleteItem('content', 'enquiries', $id, $expectedRevision);
        if (!$deleted) {
            $response->notFound("Inquiry '{$id}' not found.")->send();
            return;
        }

        $app->getAudit()->log(
            $user['id'] ?? 'usr-sys',
            $user['name'] ?? 'System',
            'DELETE',
            'enquiries',
            $id,
            "Deleted inquiry for {$existing['clientName']}",
            $request->getClientIp()
        );

        $response->success(['id' => $id], 'Inquiry deleted.')->send();
    }
}
