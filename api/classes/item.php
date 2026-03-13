<?php

require_once __DIR__ . '/../helpers.php';
require_once __DIR__ . '/../db.php';

$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$id = (int) basename($path);
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    try {
        $stmt = $pdo->prepare("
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
            WHERE id_class = ?
            LIMIT 1
        ");
        $stmt->execute([$id]);
        $item = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$item) {
            json_response([
                'ok' => false,
                'error' => 'Занятие не найдено'
            ], 404);
        }

        json_response([
            'ok' => true,
            'data' => $item
        ]);
    } catch (Throwable $e) {
        json_response([
            'ok' => false,
            'error' => $e->getMessage()
        ], 500);
    }
}

if ($method === 'PUT') {
    try {
        $data = json_decode(file_get_contents('php://input'), true);

        $stmt = $pdo->prepare("
            UPDATE classes
            SET
                name_class = ?,
                id_teacher = ?,
                type_lesson = ?,
                class_date = ?,
                max_dogs = ?,
                booked_dogs = ?
            WHERE id_class = ?
        ");

        $stmt->execute([
            $data['name_class'] ?? '',
            (int)($data['id_teacher'] ?? 1),
            $data['type_lesson'] ?? '',
            $data['class_date'] ?? '',
            (int)($data['max_dogs'] ?? 0),
            (int)($data['booked_dogs'] ?? 0),
            $id
        ]);

        json_response([
            'ok' => true,
            'message' => 'Занятие обновлено'
        ]);
    } catch (Throwable $e) {
        json_response([
            'ok' => false,
            'error' => $e->getMessage()
        ], 500);
    }
}

if ($method === 'DELETE') {
    try {
        $pdo->beginTransaction();

        // Удаляем связанные записи на занятие
        $stmt = $pdo->prepare("DELETE FROM orders WHERE id_class = ?");
        $stmt->execute([$id]);

        // У собак убираем привязку к занятию
        $stmt = $pdo->prepare("UPDATE dogs SET id_class = NULL WHERE id_class = ?");
        $stmt->execute([$id]);

        // Теперь удаляем само занятие
        $stmt = $pdo->prepare("DELETE FROM classes WHERE id_class = ?");
        $stmt->execute([$id]);

        $pdo->commit();

        json_response([
            'ok' => true,
            'message' => 'Занятие удалено'
        ]);
    } catch (Throwable $e) {
        $pdo->rollBack();

        json_response([
            'ok' => false,
            'error' => $e->getMessage()
        ], 500);
    }
}