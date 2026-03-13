<?php
require __DIR__ . '/../helpers.php';
require __DIR__ . '/../db.php';

$auth = require_role(['client']);
$user_id = $auth['user_id'];

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $stmt = $conn->prepare("SELECT id_dog, dog_name, dog_age, id_owner, id_teacher, id_class FROM dogs WHERE id_owner = ?");
    $stmt->bind_param('i', $user_id);
    if (!$stmt->execute()) {
        json_response(["ok" => false, "error" => "Ошибка БД"], 500);
    }
    $res = $stmt->get_result();
    $items = [];
    while ($row = $res->fetch_assoc()) {
        $items[] = $row;
    }
    $stmt->close();
    json_response(["ok" => true, "data" => $items]);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $body = read_json_body();
    validate_required($body, ['dog_name', 'dog_age']);

    $dog_name = trim($body['dog_name']);
    $dog_age = (int)$body['dog_age'];

    $stmt = $conn->prepare("INSERT INTO dogs (dog_name, dog_age, id_owner, id_teacher, id_class) VALUES (?,?,?,?,?)");
    $id_teacher = 0;
    $id_class = 0;
    $stmt->bind_param('siiii', $dog_name, $dog_age, $user_id, $id_teacher, $id_class);
    if (!$stmt->execute()) {
        json_response(["ok" => false, "error" => "Ошибка создания"], 500);
    }
    $id_dog = $stmt->insert_id;
    $stmt->close();

    json_response([
        "ok" => true,
        "data" => [
            "id_dog" => $id_dog,
            "dog_name" => $dog_name,
            "dog_age" => $dog_age,
            "id_owner" => $user_id,
            "id_teacher" => $id_teacher,
            "id_class" => $id_class,
        ]
    ], 201);
}

json_response(["ok" => false, "error" => "Метод не поддерживается"], 405);
