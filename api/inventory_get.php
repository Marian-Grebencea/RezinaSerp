<?php
// api/inventory_get.php
declare(strict_types=1);
require __DIR__ . '/config.php';

$q = trim((string)($_GET['q'] ?? ''));

function likeParam(string $q): string {
  return '%' . str_replace(['%', '_'], ['\%', '\_'], $q) . '%';
}

try {
  if ($q !== '') {
    $p = likeParam($q);

    $st1 = $pdo->prepare("
      SELECT sku, brand, model, size, season, price_rub AS Price_RUB, qty AS Qty, status AS Status, warehouse AS Warehouse, updated_at AS UpdatedAt, notes AS Notes, photo AS Photo
      FROM tires
      WHERE brand LIKE :p OR model LIKE :p OR size LIKE :p OR season LIKE :p OR notes LIKE :p
      ORDER BY updated_at DESC
      LIMIT 2000
    ");
    $st1->execute([':p' => $p]);
    $tires = $st1->fetchAll();

    $st2 = $pdo->prepare("
      SELECT sku, brand, model, size, pcd, et, cb, color, price_rub AS Price_RUB, qty AS Qty, status AS Status, warehouse AS Warehouse, updated_at AS UpdatedAt, notes AS Notes, photo AS Photo
      FROM wheels
      WHERE brand LIKE :p OR model LIKE :p OR size LIKE :p OR pcd LIKE :p OR et LIKE :p OR cb LIKE :p OR notes LIKE :p
      ORDER BY updated_at DESC
      LIMIT 2000
    ");
    $st2->execute([':p' => $p]);
    $wheels = $st2->fetchAll();
  } else {
    $tires = $pdo->query("
      SELECT sku, brand, model, size, season, price_rub AS Price_RUB, qty AS Qty, status AS Status, warehouse AS Warehouse, updated_at AS UpdatedAt, notes AS Notes, photo AS Photo
      FROM tires
      ORDER BY updated_at DESC
      LIMIT 5000
    ")->fetchAll();

    $wheels = $pdo->query("
      SELECT sku, brand, model, size, pcd, et, cb, color, price_rub AS Price_RUB, qty AS Qty, status AS Status, warehouse AS Warehouse, updated_at AS UpdatedAt, notes AS Notes, photo AS Photo
      FROM wheels
      ORDER BY updated_at DESC
      LIMIT 5000
    ")->fetchAll();
  }

  echo json_encode([
    "generated_at" => date('c'),
    "tires" => $tires,
    "wheels" => $wheels
  ], JSON_UNESCAPED_UNICODE);

} catch (Throwable $e) {
  http_response_code(500);
  echo json_encode(["error" => "Query failed"], JSON_UNESCAPED_UNICODE);
}
