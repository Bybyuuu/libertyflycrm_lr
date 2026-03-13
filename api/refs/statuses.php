<?php
require __DIR__ . '/../helpers.php';
require __DIR__ . '/../db.php';

require_role(['admin']);

$stmt = $conn->prepare("SELECT id_status, role FROM status ORDER BY id_status ASC");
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
