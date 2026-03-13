<?php

require_once __DIR__ . '/../helpers.php';
require_once __DIR__ . '/../db.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    try {
        $stmt = $pdo->query("
            SELECT
                id_class,
                name_class,
                id_teacher,
                type_lesson,
                class_date,
                is_open,
                max_dogs,
                booked_dogs
            FROM classes
            ORDER BY class_date ASC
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
            'error' => 'Classes load failed',
            'message' => $e->getMessage()
        ], 500);
    }
}

if ($method === 'POST') {
    try {
        $data = json_decode(file_get_contents('php://input'), true);

        $stmt = $pdo->prepare("
            INSERT INTO classes (
                name_class,
                id_teacher,
                type_lesson,
                class_date,
                is_open,
                max_dogs,
                booked_dogs
            ) VALUES (?, ?, ?, ?, ?, ?, ?)
        ");

        $stmt->execute([
            $data['name_class'] ?? '',
            (int)($data['id_teacher'] ?? 1),
            $data['type_lesson'] ?? '',
            $data['class_date'] ?? '',
            (int)($data['is_open'] ?? 1),
            (int)($data['max_dogs'] ?? 0),
            (int)($data['booked_dogs'] ?? 0)
        ]);

        json_response([
            'ok' => true,
            'message' => 'Занятие создано'
        ]);
    } catch (Throwable $e) {
        json_response([
            'ok' => false,
            'error' => $e->getMessage()
        ], 500);
    }
}

json_response([
    'ok' => false,
    'error' => 'Method not allowed'
], 405);