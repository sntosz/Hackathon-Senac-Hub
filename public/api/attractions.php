<?php
require_once __DIR__ . '/../includes/db.php';

header('Content-Type: application/json');

$method = $_SERVER['REQUEST_METHOD'];
$db = getDB();

if ($method === 'GET') {
    if (isset($_GET['qrCode'])) {
        $stmt = $db->prepare("SELECT * FROM attractions WHERE qrCode = ?");
        $stmt->execute([$_GET['qrCode']]);
        $result = $stmt->fetch();
        if ($result) {
            echo json_encode($result);
        } else {
            http_response_code(404);
            echo json_encode(['error' => 'Attraction not found']);
        }
    } else {
        $stmt = $db->query("SELECT * FROM attractions");
        echo json_encode($stmt->fetchAll());
    }
} elseif ($method === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    if (!isset($data['name']) || !isset($data['description']) || !isset($data['category']) || !isset($data['establishmentId'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Missing required fields']);
        exit;
    }

    $id = uniqid();
    $qrCode = "TURISMO_" . strtoupper(substr(uniqid(), -8));
    $now = date('c');

    $stmt = $db->prepare("INSERT INTO attractions (id, name, description, category, habitat, curiosities, establishmentId, qrCode, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
    $stmt->execute([
        $id,
        $data['name'],
        $data['description'],
        $data['category'],
        $data['habitat'] ?? null,
        $data['curiosities'] ?? null,
        $data['establishmentId'],
        $qrCode,
        $now,
        $now
    ]);

    echo json_encode(['id' => $id, 'qrCode' => $qrCode, 'message' => 'Attraction created']);
} elseif ($method === 'DELETE') {
    $id = $_GET['id'] ?? null;
    if (!$id) {
        http_response_code(400);
        echo json_encode(['error' => 'Missing ID']);
        exit;
    }

    $stmt = $db->prepare("DELETE FROM attractions WHERE id = ?");
    $stmt->execute([$id]);

    echo json_encode(['message' => 'Attraction deleted']);
} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
}
