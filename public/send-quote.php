<?php
// Receives the "Request a Quote" form and emails it to the company mailbox.
declare(strict_types=1);

const RECIPIENT = 'contact@freshtechhub.com';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(int $status, bool $ok, string $error = ''): void
{
    http_response_code($status);
    echo json_encode($ok ? ['ok' => true] : ['ok' => false, 'error' => $error]);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, false, 'method');
}

$data = json_decode((string) file_get_contents('php://input', false, null, 0, 20000), true);
if (!is_array($data)) {
    respond(400, false, 'format');
}

function field(array $data, string $key, int $max, bool $multiline = false): string
{
    $value = isset($data[$key]) && is_string($data[$key]) ? trim($data[$key]) : '';
    // Strip control characters; line breaks are only kept in the description.
    $value = (string) preg_replace($multiline ? '/[^\P{C}\r\n\t]/u' : '/\p{C}/u', ' ', $value);
    return (string) preg_replace('/^(.{0,' . $max . '}).*$/us', '$1', $value);
}

// Hidden field that only bots fill in: pretend it worked and send nothing.
if (field($data, 'website', 200) !== '') {
    respond(200, true);
}

$name = field($data, 'name', 100);
$email = field($data, 'email', 150);
$phone = field($data, 'phone', 40);
$service = field($data, 'service', 100);
$description = field($data, 'description', 5000, true);
$budget = field($data, 'budget', 100);

if ($name === '' || $phone === '' || $service === '' || $description === ''
    || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    respond(422, false, 'validation');
}

$subject = '=?UTF-8?B?' . base64_encode("New quote request: $service") . '?=';
$body = "New quote request from freshtechhub.com\r\n\r\n"
    . "Name: $name\r\nEmail: $email\r\nPhone: $phone\r\nService: $service\r\n"
    . 'Budget: ' . ($budget !== '' ? $budget : 'Not specified') . "\r\n\r\n"
    . "Project description:\r\n$description\r\n";

$headers = [
    'From' => 'FreshTech Website <' . RECIPIENT . '>',
    'Reply-To' => $email,
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => 'base64',
];

$sent = mail(RECIPIENT, $subject, chunk_split(base64_encode($body)), $headers, '-f' . RECIPIENT);
if (!$sent) {
    error_log('send-quote.php: mail() failed');
    respond(500, false, 'mail');
}
respond(200, true);
