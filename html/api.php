<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Fetch POST parameters
    $userPrompt = $_POST['user_prompt'] ?? null;
    $systemPrompt = $_POST['system_prompt'] ?? null;
    $uniqueId = $_POST['uniqueid'] ?? null;
    $auth = $_POST['auth'] ?? null;

    if ($auth !== 'aexie7Ei') {
        http_response_code(403);
        echo json_encode(['error' => 'Unauthorized']);
        exit;
    }

    // Respond with JSON
    header('Content-Type: application/json');

    echo json_encode($response);
    exit;
}
?>
