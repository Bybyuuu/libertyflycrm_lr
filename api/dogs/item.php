<?php
require __DIR__ . '/../helpers.php';
require __DIR__ . '/../db.php';

$auth = require_role(['client']);
$user_id = $auth['user_id'];
$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
if ($id <= 0) {
    json_response(["ok" => false, "error" => "Некорректный ID"], 400);
}

if ($_SERVER['REQUEST_METHOD'] === 'PUT') {
    $body = read_json_body();
    validate_required($body, ['dog_name']);
    $dog_name = trim($body['dog_name']);

    $stmt = $conn->prepare("UPDATE dogs SET dog_name = ? WHERE id_dog = ? AND id_owner = ?");
    $stmt->bind_param('sii', $dog_name, $id, $user_id);
    if (!$stmt->execute()) {
        json_response(["ok" => false, "error" => "Ошибка обновления"], 500);
    }
    if ($stmt->affected_rows === 0) {
        json_response(["ok" => false, "error" => "Собака не найдена"], 404);
    }
    $stmt->close();

    json_response(["ok" => true, "data" => ["id_dog" => $id, "dog_name" => $dog_name]]);
}

if ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    $stmt = $conn->prepare("DELETE FROM dogs WHERE id_dog = ? AND id_owner = ?");
    $stmt->bind_param('ii', $id, $user_id);
    if (!$stmt->execute()) {
        json_response(["ok" => false, "error" => "Ошибка удаления"], 500);
    }
    if ($stmt->affected_rows === 0) {
        json_response(["ok" => false, "error" => "Собака не найдена"], 404);
    }
    $stmt->close();

    json_response(["ok" => true, "data" => "deleted"]);
}

json_response(["ok" => false, "error" => "Метод не поддерживается"], 405);
