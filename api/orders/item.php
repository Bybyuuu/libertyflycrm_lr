<?php

require_once __DIR__ . '/../helpers.php';
require_once __DIR__ . '/../db.php';

$id = (int) basename(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH));

if ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    try {
        $stmt = $pdo->prepare("SELECT id_class FROM orders WHERE id_order = ?");
        $stmt->execute([$id]);
        $order = $stmt->fetch();

        if (!$order) {
            json_response([
                'ok' => false,
                'error' => 'Запись не найдена'
            ], 404);
        }

        $pdo->prepare("DELETE FROM orders WHERE id_order = ?")
            ->execute([$id]);

        $pdo->prepare("
            UPDATE classes
            SET booked_dogs = booked_dogs - 1
            WHERE id_class = ? AND booked_dogs > 0
        ")->execute([$order['id_class']]);

        json_response([
            'ok' => true,
            'message' => 'Запись отменена'
        ]);
    } catch (Throwable $e) {
        json_response([
            'ok' => false,
            'error' => $e->getMessage()
        ], 500);
    }
}