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
    $path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
    $base = '/api/statistics/';
    $id_user = (int) str_replace($base, '', $path);

    if ($id_user <= 0) {
        json_response([
            'ok' => false,
            'error' => 'Некорректный id пользователя'
        ], 400);
    }

    $stmt = $pdo->prepare("SELECT COUNT(*) AS cnt FROM orders WHERE id_user = ?");
    $stmt->execute([$id_user]);
    $totalBookings = (int) $stmt->fetch()['cnt'];

    $stmt = $pdo->prepare("
        SELECT COUNT(*) AS cnt
        FROM orders o
        JOIN classes c ON c.id_class = o.id_class
        WHERE o.id_user = ? AND c.class_date >= CURDATE()
    ");
    $stmt->execute([$id_user]);
    $upcomingBookings = (int) $stmt->fetch()['cnt'];

    $stmt = $pdo->prepare("
        SELECT COUNT(*) AS cnt
        FROM orders o
        JOIN classes c ON c.id_class = o.id_class
        WHERE o.id_user = ? AND c.class_date < CURDATE()
    ");
    $stmt->execute([$id_user]);
    $pastBookings = (int) $stmt->fetch()['cnt'];

    $stmt = $pdo->query("SELECT COUNT(*) AS cnt FROM classes WHERE is_open = 1");
    $openClasses = (int) $stmt->fetch()['cnt'];

    $stmt = $pdo->prepare("
        SELECT
            o.id_order,
            c.name_class,
            c.class_date,
            c.type_lesson
        FROM orders o
        JOIN classes c ON c.id_class = o.id_class
        WHERE o.id_user = ?
        ORDER BY o.id_order DESC
        LIMIT 10
    ");
    $stmt->execute([$id_user]);
    $recentBookings = $stmt->fetchAll();

    json_response([
        'ok' => true,
        'data' => [
            'totalBookings' => $totalBookings,
            'upcomingBookings' => $upcomingBookings,
            'pastBookings' => $pastBookings,
            'openClasses' => $openClasses,
            'recentBookings' => $recentBookings,
        ]
    ]);
} catch (Throwable $e) {
    json_response([
        'ok' => false,
        'error' => 'Statistics load failed',
        'message' => $e->getMessage()
    ], 500);
}