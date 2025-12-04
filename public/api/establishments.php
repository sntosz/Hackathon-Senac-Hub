<?php
require_once __DIR__ . '/../includes/db.php';

header('Content-Type: application/json');

$method = $_SERVER['REQUEST_METHOD'];
$db = getDB();

if ($method === 'GET') {
    $stmt = $db->query("SELECT * FROM establishments");
    echo json_encode($stmt->fetchAll());
} elseif ($method === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    // Simple validation
    if (!isset($data['name']) || !isset($data['address']) || !isset($data['type'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Missing required fields']);
        exit;
    }

    $id = uniqid(); // Using uniqid as a simple UUID replacement
    $now = date('c');

    $stmt = $db->prepare("INSERT INTO establishments (id, name, address, type, phone, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?)");
    $stmt->execute([
        $id,
        $data['name'],
        $data['address'],
        $data['type'],
        $data['phone'] ?? null,
        $now,
        $now
    ]);

    echo json_encode(['id' => $id, 'message' => 'Establishment created']);
} elseif ($method === 'DELETE') {
    // Assuming ID is passed in query string for simplicity: ?id=...
    $id = $_GET['id'] ?? null;
    if (!$id) {
        http_response_code(400);
        echo json_encode(['error' => 'Missing ID']);
        exit;
    }

    // Delete related attractions first
    $stmt = $db->prepare("DELETE FROM attractions WHERE establishmentId = ?");
    $stmt->execute([$id]);

    $stmt = $db->prepare("DELETE FROM establishments WHERE id = ?");
    $stmt->execute([$id]);

    echo json_encode(['message' => 'Establishment deleted']);
} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
}
