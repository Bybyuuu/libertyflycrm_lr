<?php

require_once __DIR__ . '/../helpers.php';
require_once __DIR__ . '/../db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    json_response([
        'ok' => false,
        'error' => 'Method not allowed'
    ], 405);
}

$id_class = isset($_GET['id_class']) ? (int) $_GET['id_class'] : 0;

if ($id_class <= 0) {
    json_response([
        'ok' => false,
        'error' => 'Не передан id занятия'
    ], 400);
}

try {
    $classStmt = $pdo->prepare("
        SELECT
            id_class,
            name_class,
            type_lesson,
            class_date,
            max_dogs,
            booked_dogs
        FROM classes
        WHERE id_class = ?
        LIMIT 1
    ");
    $classStmt->execute([$id_class]);
    $classItem = $classStmt->fetch(PDO::FETCH_ASSOC);

    if (!$classItem) {
        json_response([
            'ok' => false,
            'error' => 'Занятие не найдено'
        ], 404);
    }

    $usersStmt = $pdo->prepare("
        SELECT
            o.id_order,
            o.id_user,
            o.is_attended,
            u.user_name,
            u.login
        FROM orders o
        INNER JOIN users u ON u.id_user = o.id_user
        WHERE o.id_class = ?
        ORDER BY u.user_name ASC
    ");
    $usersStmt->execute([$id_class]);
    $bookings = $usersStmt->fetchAll(PDO::FETCH_ASSOC);

    $attendedCount = 0;
    foreach ($bookings as $item) {
        if ((int)$item['is_attended'] === 1) {
            $attendedCount++;
        }
    }

    json_response([
        'ok' => true,
        'data' => [
            'class' => $classItem,
            'bookings' => $bookings,
            'totalBookings' => count($bookings),
            'attendedCount' => $attendedCount
        ]
    ]);
} catch (Throwable $e) {
    json_response([
        'ok' => false,
        'error' => 'Class statistics load failed',
        'message' => $e->getMessage()
    ], 500);
}