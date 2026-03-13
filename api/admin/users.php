<?php

require_once __DIR__ . '/../helpers.php';
require_once __DIR__ . '/../db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    json_response([
        'ok' => false,
        'error' => 'Method not allowed'
    ], 405);
}

try {
    $stmt = $pdo->query("
        SELECT 
            id_user,
            user_name,
            login,
            id_status
        FROM users
        ORDER BY id_user ASC
    ");

    $items = $stmt->fetchAll(PDO::FETCH_ASSOC);

    json_response([
        'ok' => true,
        'data' => [
            'items' => $items
        ]
    ]);
} catch (Throwable $e) {
    json_response([
        'ok' => false,
        'error' => 'Users load failed',
        'message' => $e->getMessage()
    ], 500);
}