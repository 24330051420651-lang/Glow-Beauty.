
<?php
header("Content-Type: application/json; charset=utf-8");

require_once __DIR__ . "/../conexion.php";

$sql = "SELECT id, nombre, categoria, precio, cantidad, descripcion, imagen FROM productos";

$resultado = $conexion->query($sql);

$productos = [];

if (!$resultado) {
    http_response_code(500);
    echo json_encode(["error" => "No se pudieron consultar los productos."], JSON_UNESCAPED_UNICODE);
    $conexion->close();
    exit;
}

while ($fila = $resultado->fetch_assoc()) {
    $productos[] = $fila;
}

echo json_encode($productos, JSON_UNESCAPED_UNICODE);

$conexion->close();
?>
