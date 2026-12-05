
<?php
require_once "conexion.php";

$mensaje = "";

if (isset($_GET["id"])) {
    $id = $_GET["id"];

    $stmt = $conexion->prepare("DELETE FROM productos WHERE id = ?");
    $stmt->bind_param("i", $id);

    if ($stmt->execute()) {
        $mensaje = "¡Producto eliminado correctamente!";
    } else {
        $mensaje = "Error al eliminar el producto.";
    }

    $stmt->close();
}
?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Eliminar producto - Glow Beauty</title>
</head>
<body>

<h1>Eliminar producto</h1>

<p><?php echo $mensaje; ?></p>

<a href="administrar_productos.php">Volver a administrar productos</a>

</body>
</html>
