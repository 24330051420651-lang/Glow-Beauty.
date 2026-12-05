
<?php
require_once "conexion.php";

$id = $_GET["id"] ?? 0;
$mensaje = "";

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $id = $_POST["id"];
    $nombre = $_POST["nombre"];
    $categoria = $_POST["categoria"];
    $precio = $_POST["precio"];
    $cantidad = $_POST["cantidad"];
    $descripcion = $_POST["descripcion"];
    $imagen = $_POST["imagen"];

    $sql = "UPDATE productos SET nombre=?, categoria=?, precio=?, cantidad=?, descripcion=?, imagen=? WHERE id=?";

    $stmt = $conexion->prepare($sql);
    $stmt->bind_param("ssdissi", $nombre, $categoria, $precio, $cantidad, $descripcion, $imagen, $id);

    if ($stmt->execute()) {
        $mensaje = "¡Producto actualizado correctamente!";
    } else {
        $mensaje = "Error al actualizar el producto.";
    }
}

$stmt = $conexion->prepare("SELECT * FROM productos WHERE id=?");
$stmt->bind_param("i", $id);
$stmt->execute();
$producto = $stmt->get_result()->fetch_assoc();

if (!$producto) {
    die("Producto no encontrado.");
}
?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Editar producto - Glow Beauty</title>
</head>
<body>

<h1>Editar producto</h1>

<p><?php echo $mensaje; ?></p>

<form method="POST">
    <input type="hidden" name="id" value="<?php echo $producto['id']; ?>">

    <label>Nombre:</label>
    <input type="text" name="nombre" value="<?php echo htmlspecialchars($producto['nombre']); ?>" required><br><br>

    <label>Categoría:</label>
    <input type="text" name="categoria" value="<?php echo htmlspecialchars($producto['categoria']); ?>" required><br><br>

    <label>Precio:</label>
    <input type="number" step="0.01" name="precio" value="<?php echo $producto['precio']; ?>" required><br><br>

    <label>Cantidad:</label>
    <input type="number" name="cantidad" value="<?php echo $producto['cantidad']; ?>" required><br><br>

    <label>Descripción:</label>
    <textarea name="descripcion"><?php echo htmlspecialchars($producto['descripcion']); ?></textarea><br><br>

    <label>Imagen:</label>
    <input type="text" name="imagen" value="<?php echo htmlspecialchars($producto['imagen']); ?>"><br><br>

    <button type="submit">Actualizar producto</button>
</form>

<p><a href="administrar_productos.php">Volver a administrar productos</a></p>

</body>
</html>
