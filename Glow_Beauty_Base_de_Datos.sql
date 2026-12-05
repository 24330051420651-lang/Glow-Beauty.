-- =====================================================
-- PROYECTO: GLOW BEAUTY
-- Base de datos: glow_beauty
-- Archivo para crear la base de datos, la tabla y los 32 productos iniciales
-- =====================================================

CREATE DATABASE IF NOT EXISTS glow_beauty
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE glow_beauty;

CREATE TABLE IF NOT EXISTS productos (
    id INT NOT NULL AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    cantidad INT NOT NULL,
    descripcion TEXT,
    imagen VARCHAR(255),
    PRIMARY KEY (id)
);

INSERT INTO productos (id, nombre, categoria, precio, cantidad, descripcion, imagen) VALUES
(1, 'Labial rosa', 'Labios', 129.00, 10, 'Labial rosa', '1.jpg'),
(2, 'Lip Gloss', 'Labios', 89.00, 10, 'Brillo para labios', '2.jpg'),
(3, 'Hidratante Labial', 'Labios', 79.00, 10, 'Hidratante para labios', '3.jpg'),
(4, 'Labial Nude', 'Labios', 119.00, 10, 'Labial tono nude', '4nud.jpg'),
(5, 'Tinta para labios', 'Labios', 100.00, 10, 'Tinta para labios', '5.jpg'),
(6, 'Glitter', 'Labios', 85.00, 10, 'Glitter para maquillaje', '6.jpg'),
(7, 'Delineador de labios', 'Labios', 45.00, 10, 'Delineador para labios', '7.jpg'),
(8, 'Exfoliante labial', 'Labios', 129.00, 10, 'Exfoliante para labios', '8.jpg'),
(9, 'Paleta de sombras', 'Ojos', 299.00, 10, 'Paleta de sombras', '9.jpg'),
(10, 'Máscara de pestañas', 'Ojos', 149.00, 10, 'Máscara para pestañas', '10.jpg'),
(11, 'Delineador negro', 'Ojos', 65.00, 10, 'Delineador negro', '15deli.jpg'),
(12, 'Lápiz para cejas', 'Ojos', 85.00, 10, 'Lápiz para cejas', '11.jpg'),
(13, 'Pestañas postizas', 'Ojos', 60.00, 10, 'Pestañas postizas', '12.jpg'),
(14, 'Primer para ojos', 'Ojos', 320.00, 10, 'Primer para ojos', '13.jpg'),
(15, 'Iluminador', 'Ojos', 99.00, 10, 'Iluminador', '14.jpg'),
(16, 'Rizador de pestañas', 'Ojos', 49.00, 10, 'Rizador de pestañas', '15.jpg'),
(17, 'Rubor', 'Rostro', 90.00, 10, 'Rubor para rostro', '17.jpg'),
(18, 'Base de maquillaje', 'Rostro', 229.00, 10, 'Base de maquillaje', '18.jpg'),
(19, 'Corrector', 'Rostro', 145.00, 10, 'Corrector de maquillaje', '19.jpg'),
(20, 'Iluminador facial', 'Rostro', 119.00, 10, 'Iluminador facial', '20.jpg'),
(21, 'Polvo compacto', 'Rostro', 169.00, 10, 'Polvo compacto', '21.jpg'),
(22, 'Primer facial', 'Rostro', 199.00, 10, 'Primer facial', '22.jpg'),
(23, 'Bronzer', 'Rostro', 145.00, 10, 'Bronzer para rostro', '23.jpg'),
(24, 'Fijador de maquillaje', 'Rostro', 299.00, 10, 'Fijador de maquillaje', '24.jpg'),
(25, 'Brocha de maquillaje', 'Accesorios', 99.00, 10, 'Brocha de maquillaje', '25.jpg'),
(26, 'Esponja de maquillaje', 'Accesorios', 49.00, 10, 'Esponja de maquillaje', '26.jpg'),
(27, 'Espejo compacto', 'Accesorios', 45.00, 10, 'Espejo compacto', '27.jpg'),
(28, 'Cosmetiquera', 'Accesorios', 399.00, 10, 'Cosmetiquera', '28.jpg'),
(29, 'Pinzas para cejas', 'Accesorios', 79.00, 10, 'Pinzas para cejas', '29.jpg'),
(30, 'Organizador de maquillaje', 'Accesorios', 299.00, 10, 'Organizador de maquillaje', '30.jpg'),
(31, 'Diademas para maquillar', 'Accesorios', 59.00, 10, 'Diademas para maquillar', '31.jpg'),
(32, 'Aplicadores de sombras', 'Accesorios', 39.00, 10, 'Aplicadores de sombras', '32.jpg');

ALTER TABLE productos AUTO_INCREMENT = 33;
