<?php
require __DIR__ . '/../helpers.php';

session_unset();
session_destroy();

json_response(["ok" => true, "data" => "logout"]);
