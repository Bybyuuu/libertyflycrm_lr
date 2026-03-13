<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/db.php';

session_start();

cors_headers();

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'];
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$base = '/api';
$path = str_replace($base, '', $path);

switch (true) {
    // AUTH
    case $path === '/auth/register' && $method === 'POST':
        require __DIR__ . '/auth/register.php';
        break;

    case $path === '/auth/login' && $method === 'POST':
        require __DIR__ . '/auth/login.php';
        break;

    case $path === '/auth/logout' && $method === 'POST':
        require __DIR__ . '/auth/logout.php';
        break;

    // CLASSES
    case $path === '/classes' && in_array($method, ['GET', 'POST'], true):
    require __DIR__ . '/classes/index.php';
    break;

    case preg_match('#^/classes/\d+$#', $path) && in_array($method, ['GET', 'PUT', 'DELETE'], true):
        require __DIR__ . '/classes/item.php';
        break;

    // DOGS
    case $path === '/dogs' && $method === 'GET':
        require __DIR__ . '/dogs/index.php';
        break;

    case preg_match('#^/dogs/\d+$#', $path) && $method === 'GET':
        require __DIR__ . '/dogs/item.php';
        break;

    // ORDERS
    case $path === '/orders' && $method === 'GET':
        require __DIR__ . '/orders/index.php';
        break;

    case $path === '/orders' && $method === 'POST':
        require __DIR__ . '/orders/index.php';
        break;

    case preg_match('#^/orders/\d+$#', $path) && $method === 'DELETE':
        require __DIR__ . '/orders/item.php';
        break;
    case $path === '/statistics/admin' && $method === 'GET':
    require __DIR__ . '/statistics/admin.php';
    break;

    
    // ADMIN
    case $path === '/admin/class-stats' && $method === 'GET':
        require __DIR__ . '/admin/class_stats.php';
        break;

    case $path === '/admin/attendance' && $method === 'POST':
        require __DIR__ . '/admin/attendance.php';
        break;

    case $path === '/admin/users' && $method === 'GET':
        require __DIR__ . '/admin/users.php';
        break;

    case $path === '/admin/role' && $method === 'POST':
        require __DIR__ . '/admin/role.php';
        break;

    case $path === '/admin/bookings-week' && $method === 'GET':
        require __DIR__ . '/admin/bookings_week.php';
        break;

    case preg_match('#^/statistics/\d+$#', $path) && $method === 'GET':
        require __DIR__ . '/statistics/item.php';
        break;
    // STATISTICS
    case preg_match('#^/statistics/\d+$#', $path) && $method === 'GET':
        require __DIR__ . '/statistics/item.php';
        break;

    default:
        json_response([
            'ok' => false,
            'error' => 'Route not found',
            'path' => $path,
            'method' => $method
        ], 404);
}