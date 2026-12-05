
<?php
require_once "conexion.php";

$sql = "SELECT * FROM productos";
$resultado = $conexion->query($sql);

if ($resultado->num_rows > 0) {
    while ($producto = $resultado->fetch_assoc()) {
        echo "<h3>" . $producto["nombre"] . "</h3>";
        echo "<p>Categoria: " . $producto["categoria"] . "</p>";
        echo "<p>Precio: $" . $producto["precio"] . "</p>";
        echo "<p>Cantidad: " . $producto["cantidad"] . "</p>";
        echo "<p>Descripcion: " . $producto["descripcion"] . "</p>";
        echo "<hr>";
    }
} else {
    echo "No hay productos registrados.";
}

$conexion->close();
?>
