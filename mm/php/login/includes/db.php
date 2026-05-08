
<?php
// DB connection (PDO)
$DB_HOST = '127.0.0.1';
$DB_NAME = 'kid_learning1';
$DB_USER = 'root';
$DB_PASS = ''; // WAMP/XAMPP default; production မှာ password သတ်မှတ်ပါ

$dsn = "mysql:host={$DB_HOST};dbname={$DB_NAME};charset=utf8mb4";

try {
    $pdo = new PDO($dsn, $DB_USER, $DB_PASS, [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ]);
} catch (PDOException $e) {
    exit('DB Connection failed: ' . htmlspecialchars($e->getMessage()));
}
