<?php
$conn = new mysqli(
    '127.0.0.1',
    'root',
    'root',
    'LIBERTYFLY',
    8889
);

if ($conn->connect_error) {
    die('Ошибка подключения к БД: ' . $conn->connect_error);
}

$conn->set_charset('utf8mb4');
