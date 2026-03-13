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
    $popularStmt = $pdo->query("
        SELECT
            c.id_class,
            c.name_class,
            c.type_lesson,
            c.class_date,
            u.user_name AS teacher_name,
            COUNT(o.id_order) AS bookings_count
        FROM classes c
        LEFT JOIN users u ON u.id_user = c.id_teacher
        LEFT JOIN orders o ON o.id_class = c.id_class
        GROUP BY
            c.id_class,
            c.name_class,
            c.type_lesson,
            c.class_date,
            u.user_name
        ORDER BY bookings_count DESC, c.class_date ASC
        LIMIT 10
    ");

    $popularClasses = $popularStmt->fetchAll(PDO::FETCH_ASSOC);

    $totalStmt = $pdo->query("
        SELECT COUNT(*) AS total_bookings
        FROM orders
    ");
    $totalBookings = (int) $totalStmt->fetch(PDO::FETCH_ASSOC)['total_bookings'];

    $usersStmt = $pdo->query("
        SELECT COUNT(*) AS total_users
        FROM users
    ");
    $totalUsers = (int) $usersStmt->fetch(PDO::FETCH_ASSOC)['total_users'];

    $classesStmt = $pdo->query("
        SELECT COUNT(*) AS total_classes
        FROM classes
    ");
    $totalClasses = (int) $classesStmt->fetch(PDO::FETCH_ASSOC)['total_classes'];

    json_response([
        'ok' => true,
        'data' => [
            'totalBookings' => $totalBookings,
            'totalUsers' => $totalUsers,
            'totalClasses' => $totalClasses,
            'popularClasses' => $popularClasses
        ]
    ]);
} catch (Throwable $e) {
    json_response([
        'ok' => false,
        'error' => 'Admin statistics load failed',
        'message' => $e->getMessage()
    ], 500);
}