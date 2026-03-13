<?php
require __DIR__ . '/../helpers.php';
require __DIR__ . '/../db.php';

$stmt = $conn->prepare("SELECT id_payment_type, payment_name FROM payment_types ORDER BY id_payment_type ASC");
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
