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

    $user_name = trim(
        $data['user_name']
        ?? $data['userName']
        ?? $data['full_name']
        ?? $data['name']
        ?? ''
    );

    $login = trim($data['login'] ?? '');
    $password = trim($data['password'] ?? '');

    if ($user_name === '' || $login === '' || $password === '') {
        json_response([
            'ok' => false,
            'error' => 'Все поля обязательны'
        ], 400);
    }

    // проверяем логин
    $check = $pdo->prepare("SELECT id_user FROM users WHERE login = ?");
    $check->execute([$login]);

    if ($check->fetch()) {
        json_response([
            'ok' => false,
            'error' => 'Логин уже существует'
        ], 400);
    }

    $password_hash = password_hash($password, PASSWORD_DEFAULT);

    $stmt = $pdo->prepare("
        INSERT INTO users (user_name, login, password, id_status)
        VALUES (?, ?, ?, 1)
    ");

    $stmt->execute([
        $user_name,
        $login,
        $password_hash
    ]);

    json_response([
        'ok' => true,
        'data' => [
            'user_name' => $user_name,
            'login' => $login
        ]
    ]);

} catch (Throwable $e) {

    json_response([
        'ok' => false,
        'error' => $e->getMessage()
    ], 500);
}