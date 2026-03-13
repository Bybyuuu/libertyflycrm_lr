<?php

require_once __DIR__ . '/../helpers.php';
require_once __DIR__ . '/../db.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    try {
        $id_user = isset($_GET['id_user']) ? (int) $_GET['id_user'] : 0;

        if ($id_user > 0) {
            $stmt = $pdo->prepare("
                SELECT 
                    o.id_order,
                    o.id_user,
                    o.id_dog,
                    o.id_class,
                    o.id_payment_type,
                    o.id_payment_status,
                    o.sum_order,
                    o.order_date,
                    c.name_class,
                    c.class_date,
                    c.type_lesson
                FROM orders o
                LEFT JOIN classes c ON c.id_class = o.id_class
                WHERE o.id_user = ?
                ORDER BY o.id_order DESC
            ");
            $stmt->execute([$id_user]);
        } else {
            $stmt = $pdo->query("
                SELECT 
                    o.id_order,
                    o.id_user,
                    o.id_dog,
                    o.id_class,
                    o.id_payment_type,
                    o.id_payment_status,
                    o.sum_order,
                    o.order_date,
                    c.name_class,
                    c.class_date,
                    c.type_lesson
                FROM orders o
                LEFT JOIN classes c ON c.id_class = o.id_class
                ORDER BY o.id_order DESC
            ");
        }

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
            'error' => 'Orders load failed',
            'message' => $e->getMessage()
        ], 500);
    }
}

if ($method === 'POST') {
    try {
        $data = json_decode(file_get_contents('php://input'), true);

        $id_user = (int) ($data['id_user'] ?? 0);
        $id_dog = (int) ($data['id_dog'] ?? 0);
        $id_class = (int) ($data['id_class'] ?? 0);
        $id_payment_type = (int) ($data['id_payment_type'] ?? 1);

        if (!$id_user || !$id_dog || !$id_class) {
            json_response([
                'ok' => false,
                'error' => 'Некорректные данные'
            ], 400);
        }

        $check = $pdo->prepare("
            SELECT id_order
            FROM orders
            WHERE id_user = ? AND id_class = ?
            LIMIT 1
        ");
        $check->execute([$id_user, $id_class]);

        if ($check->fetch()) {
            json_response([
                'ok' => false,
                'error' => 'Вы уже записаны на это занятие'
            ], 400);
        }

        $classStmt = $pdo->prepare("
            SELECT max_dogs, booked_dogs
            FROM classes
            WHERE id_class = ?
            LIMIT 1
        ");
        $classStmt->execute([$id_class]);
        $classRow = $classStmt->fetch(PDO::FETCH_ASSOC);

        if (!$classRow) {
            json_response([
                'ok' => false,
                'error' => 'Занятие не найдено'
            ], 404);
        }

        if ((int)$classRow['booked_dogs'] >= (int)$classRow['max_dogs']) {
            json_response([
                'ok' => false,
                'error' => 'Свободных мест нет'
            ], 400);
        }

        $sum_order = 1000.00;
        $id_payment_status = 1;
        $order_date = date('Y-m-d');

        $stmt = $pdo->prepare("
            INSERT INTO orders 
            (id_user, id_dog, id_class, sum_order, order_date, id_payment_type, id_payment_status)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ");

        $stmt->execute([
            $id_user,
            $id_dog,
            $id_class,
            $sum_order,
            $order_date,
            $id_payment_type,
            $id_payment_status
        ]);

        $update = $pdo->prepare("
            UPDATE classes
            SET booked_dogs = booked_dogs + 1
            WHERE id_class = ?
        ");
        $update->execute([$id_class]);

        json_response([
            'ok' => true,
            'message' => 'Запись создана'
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