<?php

require_once __DIR__ . '/../helpers.php';
require_once __DIR__ . '/../db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response([
        'ok' => false,
        'error' => 'Method not allowed'
    ], 405);
}

try {
    $data = json_decode(file_get_contents('php://input'), true);

    $id_user = (int)($data['id_user'] ?? 0);
    $id_status = (int)($data['id_status'] ?? 0);

    if (!$id_user || !$id_status) {
        json_response([
            'ok' => false,
            'error' => 'Некорректные данные'
        ], 400);
    }

    $stmt = $pdo->prepare("
        UPDATE users
        SET id_status = ?
        WHERE id_user = ?
    ");
    $stmt->execute([$id_status, $id_user]);

    json_response([
        'ok' => true,
        'message' => 'Роль обновлена'
    ]);
} catch (Throwable $e) {
    json_response([
        'ok' => false,
        'error' => 'Role update failed',
        'message' => $e->getMessage()
    ], 500);
}