<?php

require_once __DIR__ . '/../db.php';
require_once __DIR__ . '/../helpers.php';

$data = json_decode(file_get_contents('php://input'), true);

$login = trim($data['login'] ?? '');
$password = trim($data['password'] ?? '');

if ($login === '' || $password === '') {
    json_response([
        'ok' => false,
        'error' => 'Введите логин и пароль'
    ], 400);
}

$stmt = $pdo->prepare("SELECT * FROM users WHERE login = ?");
$stmt->execute([$login]);

$user = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$user) {
    json_response([
        'ok' => false,
        'error' => 'Неверный логин или пароль'
    ], 401);
}

$storedPassword = $user['password'];

// Поддержка и обычного пароля, и password_hash
$isValidPassword =
    $password === $storedPassword ||
    password_verify($password, $storedPassword);

if (!$isValidPassword) {
    json_response([
        'ok' => false,
        'error' => 'Неверный логин или пароль'
    ], 401);
}

$_SESSION['user'] = [
    'id_user' => $user['id_user'],
    'login' => $user['login'],
    'user_name' => $user['user_name'],
    'id_status' => $user['id_status']
];

json_response([
    'ok' => true,
    'data' => $_SESSION['user']
]);