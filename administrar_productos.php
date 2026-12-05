
<?php
require_once "conexion.php";

$sql = "SELECT * FROM productos ORDER BY id ASC";
$resultado = $conexion->query($sql);
if (!$resultado) {
    die("Error al consultar los productos: " . htmlspecialchars($conexion->error));
}
?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Administrar productos - Glow Beauty</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            background: #fff0f5;
            padding: 30px;
        }

        h1 {
            color: #b04b78;
            text-align: center;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            background: white;
        }

        th, td {
            border: 1px solid #e5b5ca;
            padding: 12px;
            text-align: center;
        }

        th {
            background: #e9a9c3;
        }

        a {
            text-decoration: none;
            color: #a12d65;
            font-weight: bold;
        }

        .agregar {
            display: inline-block;
            background: #c85d8b;
            color: white;
            padding: 12px 18px;
            margin-bottom: 20px;
            border-radius: 8px;
        }
    </style>
</head>

<body>

<h1>Administración de productos</h1>

<a class="agregar" href="agregar_producto.php">
    + Agregar producto
</a>

<?php if ($resultado->num_rows === 0) { ?>
    <p style="text-align:center;">Todavía no hay productos registrados. Puedes agregar el primero.</p>
<?php } ?>

<table>
    <tr>
        <th>ID</th>
        <th>Nombre</th>
        <th>Categoría</th>
        <th>Precio</th>
        <th>Cantidad</th>
        <th>Acciones</th>
    </tr>

    <?php while ($producto = $resultado->fetch_assoc()) { ?>
    <tr>
        <td><?php echo $producto["id"]; ?></td>
        <td><?php echo htmlspecialchars($producto["nombre"]); ?></td>
        <td><?php echo htmlspecialchars($producto["categoria"]); ?></td>
        <td>$<?php echo $producto["precio"]; ?></td>
        <td><?php echo $producto["cantidad"]; ?></td>

        <td>
            <a href="editar_producto.php?id=<?php echo $producto['id']; ?>">
                Editar
            </a>

            |

            <a href="eliminar_producto.php?id=<?php echo $producto['id']; ?>"
               onclick="return confirm('¿Seguro que deseas eliminar este producto?');">
                Eliminar
            </a>
        </td>
    </tr>
    <?php } ?>

</table>

<br>

<a href="imagnes proyecto/Trabajofinal.html">
    Volver a Glow Beauty
</a>

</body>
</html>

<?php
$conexion->close();
?>
