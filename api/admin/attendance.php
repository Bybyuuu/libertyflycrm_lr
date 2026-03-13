<?php

require_once __DIR__ . '/../helpers.php';
require_once __DIR__ . '/../db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response([
        'ok' => false,
        'error' => 'Method not allowed'
    ], 405);
}

$data = json_decode(file_get_contents('php://input'), true);

$id_order = (int)($data['id_order'] ?? 0);
$is_attended = (int)($data['is_attended'] ?? 0);

if ($id_order <= 0) {
    json_response([
        'ok' => false,
        'error' => 'Некорректный id записи'
    ], 400);
}

try {
    $stmt = $pdo->prepare("
        UPDATE orders
        SET is_attended = ?
        WHERE id_order = ?
    ");
    $stmt->execute([$is_attended ? 1 : 0, $id_order]);

    json_response([
        'ok' => true,
        'message' => 'Посещение обновлено'
    ]);
} catch (Throwable $e) {
    json_response([
        'ok' => false,
        'error' => 'Attendance update failed',
        'message' => $e->getMessage()
    ], 500);
}