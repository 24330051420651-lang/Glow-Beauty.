
<?php
require_once "conexion.php";

$mensaje = "";

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nombre = $_POST["nombre"];
    $categoria = $_POST["categoria"];
    $precio = $_POST["precio"];
    $cantidad = $_POST["cantidad"];
    $descripcion = $_POST["descripcion"];
    $imagen = $_POST["imagen"];

    $sql = "INSERT INTO productos (nombre, categoria, precio, cantidad, descripcion, imagen)
            VALUES (?, ?, ?, ?, ?, ?)";

    $stmt = $conexion->prepare($sql);
    $stmt->bind_param("ssdiss", $nombre, $categoria, $precio, $cantidad, $descripcion, $imagen);

    if ($stmt->execute()) {
        $mensaje = "¡Producto agregado correctamente!";
    } else {
        $mensaje = "Error al agregar el producto.";
    }
}
?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Agregar producto - Glow Beauty</title>
</head>
<body>

<h1>Agregar nuevo producto</h1>

<p><?php echo $mensaje; ?></p>

<form method="POST">
    <label>Nombre del producto:</label>
    <input type="text" name="nombre" required><br><br>

    <label>Categoría:</label>
    <input type="text" name="categoria" required><br><br>

    <label>Precio:</label>
    <input type="number" step="0.01" name="precio" required><br><br>

    <label>Cantidad:</label>
    <input type="number" name="cantidad" required><br><br>

    <label>Descripción:</label>
    <textarea name="descripcion"></textarea><br><br>

    <label>Nombre de la imagen:</label>
    <input type="text" name="imagen" placeholder="labial.jpg"><br><br>

    <button type="submit">Guardar producto</button>
</form>

<p><a href="administrar_productos.php">Volver a administrar productos</a></p>

</body>
</html>
