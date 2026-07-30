<?php
/**
 * Contact form handler for GreenGeeks (Apache + PHP).
 * Uses Resend HTTPS API when RESEND_API_KEY is available.
 *
 * Configure via environment variables or public/api/config.local.php:
 *   RESEND_API_KEY
 *   CONTACT_TO_EMAIL   (default ROB@ROBHOULDINGGOLF.COM)
 *   CONTACT_FROM_EMAIL (must be a verified Resend domain/sender)
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed.']);
    exit;
}

$configLocal = __DIR__ . '/config.local.php';
if (is_readable($configLocal)) {
    /** @noinspection PhpIncludeInspection */
    require $configLocal;
}

function env_val(string $key, string $default = ''): string {
    $v = getenv($key);
    if ($v !== false && $v !== '') {
        return $v;
    }
    if (defined($key)) {
        return (string) constant($key);
    }
    return $default;
}

// Honeypot
if (!empty($_POST['website'])) {
    echo json_encode(['ok' => true, 'message' => 'Thank you. Your message has been sent.']);
    exit;
}

$name = trim((string)($_POST['name'] ?? ''));
$email = trim((string)($_POST['email'] ?? ''));
$organization = trim((string)($_POST['organization'] ?? ''));
$role = trim((string)($_POST['role'] ?? ''));
$reason = trim((string)($_POST['reason'] ?? ''));
$message = trim((string)($_POST['message'] ?? ''));

if ($name === '' || $email === '' || $reason === '' || $message === '') {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Please complete all required fields.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Please provide a valid email address.']);
    exit;
}

$apiKey = env_val('RESEND_API_KEY');
$to = env_val('CONTACT_TO_EMAIL', 'ROB@ROBHOULDINGGOLF.COM');
$from = env_val('CONTACT_FROM_EMAIL', 'Contact Form <onboarding@resend.dev>');

if ($apiKey === '') {
    http_response_code(503);
    echo json_encode([
        'ok' => false,
        'error' => 'Contact delivery is not configured on this server. Please email ROB@ROBHOULDINGGOLF.COM directly.',
    ]);
    exit;
}

$reasonLabels = [
    'speaking' => 'Speaking invitation',
    'education' => 'Coaching education',
    'golfcoachos' => 'GolfCoachOS',
    'academy' => 'Academy partnership',
    'industry' => 'Industry collaboration',
    'media' => 'Media',
    'other' => 'Other',
];
$reasonLabel = $reasonLabels[$reason] ?? $reason;

$bodyText = "New contact from robhouldinggolf.com\n\n"
    . "Name: {$name}\n"
    . "Email: {$email}\n"
    . "Organization: {$organization}\n"
    . "Role: {$role}\n"
    . "Reason: {$reasonLabel}\n\n"
    . "Message:\n{$message}\n";

$payload = [
    'from' => $from,
    'to' => [$to],
    'reply_to' => $email,
    'subject' => "Contact ({$reasonLabel}): {$name}",
    'text' => $bodyText,
];

$ch = curl_init('https://api.resend.com/emails');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => [
        'Authorization: Bearer ' . $apiKey,
        'Content-Type: application/json',
    ],
    CURLOPT_POSTFIELDS => json_encode($payload),
    CURLOPT_TIMEOUT => 20,
]);

$response = curl_exec($ch);
$status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlError = curl_error($ch);
curl_close($ch);

if ($response === false || $status < 200 || $status >= 300) {
    http_response_code(502);
    echo json_encode([
        'ok' => false,
        'error' => 'Unable to deliver your message right now. Please email ROB@ROBHOULDINGGOLF.COM directly.',
        'detail' => $curlError ?: $response,
    ]);
    exit;
}

echo json_encode(['ok' => true, 'message' => 'Thank you. Your message has been sent.']);
