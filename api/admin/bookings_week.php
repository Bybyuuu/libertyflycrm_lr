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
            o.id_order,
            o.id_user,
            c.id_class,
            c.name_class,
            c.type_lesson,
            c.class_date,
            u.user_name,
            u.login
        FROM orders o
        INNER JOIN classes c ON c.id_class = o.id_class
        INNER JOIN users u ON u.id_user = o.id_user
        ORDER BY c.class_date ASC, c.name_class ASC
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
        'error' => 'Weekly bookings load failed',
        'message' => $e->getMessage()
    ], 500);
}