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

if ($_SERVER['REQUEST_METHOD'] === 'POST' && $_GET['action'] === 'addLog') {
    $inputdata = $_POST['inputdata'] ?? null;
    $outputdata = $_POST['outputdata'] ?? null;

    if (!$inputdata || !$outputdata) {
        http_response_code(400);
        echo json_encode([
            "status" => 1,
            "errorMessage" => "Required parameter(s) for addLog: inputdata, outputdata",
            "received" => $_POST
        ]);
        exit;
    }

    try {
        $stmt = $db->prepare("INSERT INTO logs (inputdata, outputdata) VALUES (?, ?)");
        $stmt->execute([$inputdata, $outputdata]);

        echo json_encode(["status" => 0, "message" => "Log added successfully"]);
    } catch (Exception $e) {
        echo json_encode(["status" => 1, "errorMessage" => $e->getMessage()]);
    }
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && $_GET['action'] === 'getLog') {
    $date = $_POST['date'] ?? null;
    $numrecords = $_POST['numrecords'] ?? null;

    if (!$data || !$numrecords) {
        http_response_code(400);
        echo json_encode([
            "status" => 1,
            "errorMessage" => "Required parameter(s) for getLogs: log_date, num_records",
            "received" => $_POST
        ]);
        exit;
    }

    try {
        $stmt = $db->prepare("SELECT Timestamp, inputData, OutputData FROM logs WHERE DATE(Timestamp) = ? LIMIT ?");
        $stmt->execute([$data, $numrecords]);
        $logs = $stmt->fetchAll(PDO::FETCH_ASSOC);

        foreach($logs as $log) {
            $log['inputData'] = json_decode($log['inputData'], true);
            $log['outputData'] = json.decode($log['outputData'], true);
        }

        echo json_encode(["status" => 0, "result" => $logs]);
    } catch (Exception $e) {
        echo json_encode(["status" => 1, "errorMessage" => $e->getMessage()]);
    }
}


?>
