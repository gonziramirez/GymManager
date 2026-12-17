USE Gimnasio1;
GO

-- ================================
-- 1) Sucursales (3 entradas)
-- ================================
INSERT INTO Sucursales (dirCalle, dirNumero) VALUES
('Av. San Martín', '1234'),
('Calle Falsa', '742'),
('Belgrano', '58');
GO

-- ================================
-- 2) Roles (4 entradas)
-- ================================
INSERT INTO Roles (descripcion) VALUES
('Administrador'),
('Recepción'),
('Profesor'),
('Mantenimiento');
GO

-- ================================
-- 3) Empleados (6 entradas)
-- ================================
INSERT INTO Empleados (dni, nombre, apellido, telefono, dirCalle, dirNumero, idRol) VALUES
('30123456','Lucas','Gonzalez','(351) 155-0001','9 de Julio','100','3'),  -- Profesor
('27456789','Martina','Lopez','(351) 155-0002','Belgrano','200','3'),      -- Profesor
('30988776','Sofia','Martinez','(351) 155-0003','San Juan','45','2'),     -- Recepción
('28555444','Diego','Perez','(351) 155-0004','Santa Fe','310','1'),       -- Admin
('31222333','Laura','Ruiz','(351) 155-0005','Mitre','88','4'),            -- Mantenimiento
('27666555','Marcos','Diaz','(351) 155-0006','Colon','12','2');          -- Recepción
GO

-- ================================
-- 4) Detalles_EmpleadoSucursal (asignaciones)
-- ================================
-- Asignamos empleados a sucursales (pueden trabajar en más de una)
INSERT INTO Detalles_EmpleadoSucursal (idEmpleado, idSucursal) VALUES
(1,1),(1,2),   -- Lucas en sucursal 1 y 2
(2,1),(2,3),   -- Martina en 1 y 3
(3,1),         -- Sofia en 1
(4,1),         -- Diego en 1 (admin central)
(5,2),         -- Laura mantenimiento en 2
(6,3);         -- Marcos recepción en 3
GO

-- ================================
-- 5) TipoSangre (todos los tipos comunes)
-- ================================
INSERT INTO TipoSangre (descripcion) VALUES
('A+'),('A-'),('B+'),('B-'),('AB+'),('AB-'),('O+'),('O-');
GO

-- ================================
-- 6) Clientes (30 entradas)
-- ================================
INSERT INTO Clientes (dni, nombre, apellido, telefono, email, dirCalle, dirNumero, idTipoSangre) VALUES
('30100001','Ana','Gomez','(351)111-0001','ana.gomez@mail.com','Rivadavia','10',1),
('30100002','Bruno','Alvarez','(351)111-0002','bruno.alvarez@mail.com','San Juan','20',3),
('30100003','Carla','Fernandez','(351)111-0003','carla.fern@mail.com','Belgrano','5',7),
('30100004','Daniel','Sosa','(351)111-0004','daniel.sosa@mail.com','Mitre','18',2),
('30100005','Elena','Vega','(351)111-0005','elena.vega@mail.com','9 de Julio','112',5),
('30100006','Fernando','Ruiz','(351)111-0006','fer.ruiz@mail.com','Chile','77',4),
('30100007','Gabriela','Molina','(351)111-0007','gabriela.m@mail.com','Pueyrredon','3',6),
('30100008','Hugo','Castro','(351)111-0008','hugo.castro@mail.com','Sarmiento','99',8),
('30100009','Ines','Moreno','(351)111-0009','ines.m@mail.com','Las Heras','21',1),
('30100010','Javier','Ramos','(351)111-0010','javi.ramos@mail.com','San Martin','42',7),
('30100011','Karina','Ortega','(351)111-0011','karina.o@mail.com','Colon','6',3),
('30100012','Luis','Nunez','(351)111-0012','luis.n@mail.com','Avellaneda','2',5),
('30100013','Maria','Paz','(351)111-0013','maria.p@mail.com','Alsina','8',2),
('30100014','Nicolas','Luna','(351)111-0014','nico.l@mail.com','Independencia','14',1),
('30100015','Olga','Peralta','(351)111-0015','olga.peralta@mail.com','Paz','9',4),
('30100016','Pablo','Sierra','(351)111-0016','pablo.s@mail.com','Urquiza','27',6),
('30100017','Quimey','Torres','(351)111-0017','quimey.t@mail.com','Moreno','50',8),
('30100018','Rocio','Bravo','(351)111-0018','rocio.b@mail.com','Mendoza','16',7),
('30100019','Sergio','Ferrer','(351)111-0019','sergio.f@mail.com','Tucuman','11',1),
('30100020','Tamara','Suarez','(351)111-0020','tamara.s@mail.com','Belgrano','33',3),
('30100021','Ulises','Herrera','(351)111-0021','ulises.h@mail.com','Buenos Aires','7',5),
('30100022','Valeria','Diaz','(351)111-0022','val.diaz@mail.com','Peron','29',2),
('30100023','Walter','Gimenez','(351)111-0023','walter.g@mail.com','Chacabuco','39',6),
('30100024','Ximena','Lopez','(351)111-0024','ximena.l@mail.com','Alem','44',8),
('30100025','Yamila','Rojas','(351)111-0025','yamila.r@mail.com','Salta','55',1),
('30100026','Zoran','Iglesias','(351)111-0026','zoran.i@mail.com','Rioja','61',4),
('30100027','Ariel','Cortes','(351)111-0027','ariel.c@mail.com','Jujuy','72',7),
('30100028','Bianca','Pellegrini','(351)111-0028','bianca.p@mail.com','Cordoba','84',5),
('30100029','Cesar','Mendes','(351)111-0029','cesar.m@mail.com','Salguero','91',2),
('30100030','Diana','Romero','(351)111-0030','diana.r@mail.com','Figueroa','100',3);
GO

-- ================================
-- 7) Inscripciones (mínimo 1 por cliente; algunos con varias)
-- ================================
-- Damos al menos 1 inscripción por cliente (sucursal elegida aleatoriamente 1-3)
INSERT INTO Inscripciones (idCliente, idSucursal, fecha) VALUES
(1,1,'2025-01-10'),(2,1,'2025-02-12'),(3,2,'2025-01-20'),(4,2,'2025-03-05'),
(5,3,'2025-01-07'),(6,1,'2025-02-01'),(7,3,'2025-04-15'),(8,1,'2025-05-02'),
(9,2,'2025-01-13'),(10,1,'2025-03-21'),(11,2,'2025-01-30'),(12,3,'2025-02-14'),
(13,1,'2025-01-25'),(14,2,'2025-04-01'),(15,3,'2025-03-18'),(16,1,'2025-02-25'),
(17,1,'2025-01-05'),(18,2,'2025-02-09'),(19,3,'2025-05-11'),(20,1,'2025-06-02'),
(21,2,'2025-01-17'),(22,3,'2025-07-09'),(23,1,'2025-03-30'),(24,3,'2025-04-20'),
(25,2,'2025-02-05'),(26,1,'2025-01-28'),(27,2,'2025-05-06'),(28,3,'2025-06-15'),
(29,1,'2025-02-20'),(30,3,'2025-03-12');
GO

-- ================================
-- 8) Servicios (mínimo 5) -> creamos 8 en total
-- ================================
INSERT INTO Servicios (descripcion, precio) VALUES
('Musculacion', 4000.00),
('Yoga', 2500.00),
('Boxeo', 3000.00),
('Pilates', 2800.00),
('Spinning', 2200.00),
('Natacion', 3500.00),
('CrossFit', 4500.00),
('Zumba', 2000.00);
GO

-- ================================
-- 9) Detalles_HorarioServicio (horarios necesarios)
-- ================================
-- dia: 1 lunes ... 7 domingo, horarios simples de ejemplo
INSERT INTO Detalles_HorarioServicio (idServicio, dia, horaInicio, horaFinT) VALUES
-- Musculacion (clases de fuerza guiada)
(1,1,'07:00','08:30'),(1,3,'19:00','20:30'),(1,5,'18:00','19:30'),
-- Yoga
(2,2,'18:00','19:00'),(2,4,'07:30','08:30'),
-- Boxeo
(3,1,'20:00','21:00'),(3,6,'10:00','11:00'),
-- Pilates
(4,3,'09:00','10:00'),(4,5,'17:00','18:00'),
-- Spinning
(5,2,'19:30','20:15'),(5,4,'06:30','07:15'),
-- Natacion
(6,1,'10:00','11:00'),(6,3,'16:00','17:00'),
-- CrossFit
(7,2,'06:00','07:00'),(7,5,'18:30','19:30'),
-- Zumba
(8,4,'20:00','21:00'),(8,6,'11:00','12:00');
GO

-- ================================
-- 10) Detalles_ServicioSucursal (servicios disponibles por sucursal)
-- ================================
INSERT INTO Detalles_ServicioSucursal (idServicio, idSucursal) VALUES
-- Sucursal 1 ofrece casi todo
(1,1),(2,1),(3,1),(4,1),(5,1),(6,1),(7,1),(8,1),
-- Sucursal 2
(1,2),(2,2),(5,2),(6,2),(8,2),
-- Sucursal 3
(1,3),(3,3),(4,3),(6,3),(7,3);
GO

-- ================================
-- 11) Detalles_Clienteservicio (matriculaciones a servicios)
-- algunos clientes en muchos servicios; 3 clientes en 8 servicios
-- ================================
-- Clientes 1,2,3 se registran en 8 servicios (ejemplo)
INSERT INTO Detalles_Clienteservicio (idCliente, idServicio, fecha) VALUES
-- Cliente 1 - 8 servicios
(1,1,'2025-01-10'),(1,2,'2025-01-10'),(1,3,'2025-01-10'),(1,4,'2025-01-10'),
(1,5,'2025-01-10'),(1,6,'2025-01-10'),(1,7,'2025-01-10'),(1,8,'2025-01-10'),
-- Cliente 2 - 8 servicios
(2,1,'2025-02-12'),(2,2,'2025-02-12'),(2,3,'2025-02-12'),(2,4,'2025-02-12'),
(2,5,'2025-02-12'),(2,6,'2025-02-12'),(2,7,'2025-02-12'),(2,8,'2025-02-12'),
-- Cliente 3 - 8 servicios
(3,1,'2025-01-20'),(3,2,'2025-01-20'),(3,3,'2025-01-20'),(3,4,'2025-01-20'),
(3,5,'2025-01-20'),(3,6,'2025-01-20'),(3,7,'2025-01-20'),(3,8,'2025-01-20'),
-- Otros clientes (varios registros, al menos 1 cada uno)
(4,1,'2025-03-05'),(5,6,'2025-01-07'),(6,1,'2025-02-01'),(7,8,'2025-04-15'),
(8,3,'2025-05-02'),(9,2,'2025-01-13'),(10,1,'2025-03-21'),(11,5,'2025-01-30'),
(12,4,'2025-02-14'),(13,7,'2025-01-25'),(14,1,'2025-04-01'),(15,6,'2025-03-18'),
(16,1,'2025-02-25'),(17,2,'2025-01-05'),(18,3,'2025-02-09'),(19,4,'2025-05-11'),
(20,5,'2025-06-02'),(21,6,'2025-01-17'),(22,7,'2025-07-09'),(23,8,'2025-03-30'),
(24,1,'2025-04-20'),(25,2,'2025-02-05'),(26,3,'2025-01-28'),(27,4,'2025-05-06'),
(28,5,'2025-06-15'),(29,6,'2025-02-20'),(30,7,'2025-03-12');
GO

-- ================================
-- 12) Proveedores (4 entradas)
-- ================================
INSERT INTO Proveedores (razonSocial, cuit, telefono, email, direccion, fechaAlta) VALUES
('Distribuciones Deportes SRL','30-12345678-1','(351)400-1001','ventas@deportes.com','Av. Comercio 200','2024-11-01'),
('Alimentos Fit SA','30-87654321-2','(351)400-1002','contacto@alimentosfit.com','Calle Mercado 45','2025-01-05'),
('Equipamientos Gym SRL','30-11223344-3','(351)400-1003','info@gymequip.com','Pol. Ind. 7','2024-12-12'),
('Proveedora General SA','30-55667788-4','(351)400-1004','ventas@proveedora.com','Ruta 9 km 3','2025-02-20');
GO

-- ================================
-- 13) Productos (30 entradas)
-- ================================
INSERT INTO Productos (descripcion, descripcionLarga, precio, estado, fechaAlta) VALUES
('Toalla','Toalla de microfibra 60x120','800.00',1,'2025-01-02'),
('Botella Agua','Botella deportiva 750ml','1500.00',1,'2025-01-03'),
('Guantes Boxeo','Guantes 12 oz','7500.00',1,'2025-01-04'),
('Bandas Elasticas','Set 5 resistencias','3200.00',1,'2025-01-05'),
('Proteina 1kg','Proteína sabor vainilla 1kg','12000.00',1,'2025-01-06'),
('Barras Energeticas','Pack 12 barras','2500.00',1,'2025-01-07'),
('Lubricante Cinta','Lubricante cinta para cinta corrida 500ml','1800.00',1,'2025-01-08'),
('Guantes Gym','Guantes de levantamiento','2200.00',1,'2025-01-09'),
('Mat Yoga','Mat antideslizante 6mm','3500.00',1,'2025-01-10'),
('Cuerda Salto','Cuerda para saltar regulable','900.00',1,'2025-01-11'),
('Discos 1.25kg','Par de discos 1.25kg','1100.00',1,'2025-01-12'),
('Discos 2.5kg','Par de discos 2.5kg','2100.00',1,'2025-01-13'),
('Tapabocas','Tapabocas reutilizable 3pcs','600.00',1,'2025-01-14'),
('Camisa Gym','Remera deportiva hombre','4500.00',1,'2025-01-15'),
('Short Gym','Short deportivo unisex','3500.00',1,'2025-01-16'),
('Cinturon Levant','Cinturon lumbar','4200.00',1,'2025-01-17'),
('Balon Medicinal 5kg','Balón medicinal 5kg','5000.00',1,'2025-01-18'),
('Balon Medicinal 8kg','Balón medicinal 8kg','7000.00',1,'2025-01-19'),
('Kettlebell 8kg','Kettlebell 8kg','4200.00',1,'2025-01-20'),
('Kettlebell 12kg','Kettlebell 12kg','6200.00',1,'2025-01-21'),
('Step','Step aeróbico ajustable','1800.00',1,'2025-01-22'),
('Toalla Pequeña','Toalla manos','400.00',1,'2025-01-23'),
('Guantes Entreno','Guantes de agarre','2000.00',1,'2025-01-24'),
('Rodilleras','Rodilleras de soporte','3200.00',1,'2025-01-25'),
('Batido Proteina 500g','Proteína 500g sabor chocolate','7000.00',1,'2025-01-26'),
('Cinta Cardio','Cinta para cardio resistente','9500.00',1,'2025-01-27'),
('Cargador Movil','Cargador USB para gimnasio','600.00',1,'2025-01-28'),
('Proteina Vegana 1kg','Proteína vegana 1kg','14000.00',1,'2025-01-29'),
('Toalla Especial','Toalla microfibra premium','1200.00',1,'2025-01-30'),
('Katana','Katana FullTang','12000.00',1,'2025-01-30');
GO

-- ================================
-- 14) Detalles_ProveedorProducto (relacion proveedor-producto, precios de compra)
-- ================================
-- Distribuimos los productos entre proveedores y damos precio compra
INSERT INTO Detalles_ProveedorProducto (idProveedor, idProducto, precioCompra, fechaUltimaCompra) VALUES
(1,1,450.00,'2025-02-01'),(1,2,900.00,'2025-02-02'),(3,3,4200.00,'2025-02-05'),
(3,4,1800.00,'2025-02-06'),(2,5,7500.00,'2025-02-07'),(2,6,1200.00,'2025-02-08'),
(3,7,900.00,'2025-02-09'),(3,8,1100.00,'2025-02-10'),(1,9,1800.00,'2025-02-11'),
(1,10,300.00,'2025-02-11'),(1,11,500.00,'2025-02-12'),(1,12,1000.00,'2025-02-12'),
(4,13,300.00,'2025-02-13'),(4,14,2600.00,'2025-02-14'),(4,15,2000.00,'2025-02-15'),
(3,16,2400.00,'2025-02-16'),(3,17,3600.00,'2025-02-16'),(3,18,5000.00,'2025-02-16'),
(2,19,3600.00,'2025-02-17'),(2,20,5200.00,'2025-02-17'),(1,21,900.00,'2025-02-18'),
(1,22,200.00,'2025-02-18'),(1,23,900.00,'2025-02-19'),(4,24,1700.00,'2025-02-20'),
(2,25,3800.00,'2025-02-21'),(3,26,6000.00,'2025-02-22'),(4,27,200.00,'2025-02-22'),
(2,28,8000.00,'2025-02-23'),(1,29,500.00,'2025-02-24'),(1,30,700.00,'2025-02-25');
GO

-- ================================
-- 15) Stock (cantidad inicial en cada sucursal)
-- ================================
-- Para acortar, cada producto tendrá stock en al menos una sucursal (1-3), cantidades variadas
INSERT INTO Stock (idProducto, idSucursal, cantidad, fechaActualizacion) VALUES
(1,1,50,'2025-02-01'),(2,1,40,'2025-02-02'),(3,1,10,'2025-02-05'),(4,2,15,'2025-02-06'),
(5,1,20,'2025-02-07'),(6,3,60,'2025-02-08'),(7,1,25,'2025-02-09'),(8,2,30,'2025-02-10'),
(9,3,35,'2025-02-11'),(10,1,80,'2025-02-11'),(11,1,100,'2025-02-12'),(12,2,90,'2025-02-12'),
(13,3,200,'2025-02-13'),(14,1,45,'2025-02-14'),(15,2,55,'2025-02-15'),(16,3,20,'2025-02-16'),
(17,1,18,'2025-02-16'),(18,2,12,'2025-02-16'),(19,1,22,'2025-02-17'),(20,3,8,'2025-02-17'),
(21,1,75,'2025-02-18'),(22,2,120,'2025-02-18'),(23,3,40,'2025-02-19'),(24,1,16,'2025-02-20'),
(25,2,14,'2025-02-21'),(26,1,9,'2025-02-22'),(27,3,130,'2025-02-22'),(28,1,6,'2025-02-23'),
(29,2,48,'2025-02-24'),(30,3,52,'2025-02-25');
GO

-- ================================
-- 16) TiposMovimineto
-- ================================
INSERT INTO TiposMovimineto (descripcion) VALUES
('Ingreso'),('Venta'),('Ajuste'),('Devolucion');
GO

-- ================================
-- 17) MovimientosStock (ingresos iniciales)
-- ================================
-- Registramos movimientos de ingreso para cada producto
INSERT INTO MovimientosStock (idProducto, idSucursal, idtipoMovimiento, cantidad, fechaMovimiento, usuario, observaciones) VALUES
(1,1,1,50,'2025-02-01','admin','Ingreso inicial'),
(2,1,1,40,'2025-02-02','admin','Ingreso inicial'),
(3,1,1,10,'2025-02-05','admin','Ingreso inicial'),
(4,2,1,15,'2025-02-06','admin','Ingreso inicial'),
(5,1,1,20,'2025-02-07','admin','Ingreso inicial'),
(6,3,1,60,'2025-02-08','admin','Ingreso inicial'),
(7,1,1,25,'2025-02-09','admin','Ingreso inicial'),
(8,2,1,30,'2025-02-10','admin','Ingreso inicial'),
(9,3,1,35,'2025-02-11','admin','Ingreso inicial'),
(10,1,1,80,'2025-02-11','admin','Ingreso inicial'),
(11,1,1,100,'2025-02-12','admin','Ingreso inicial'),
(12,2,1,90,'2025-02-12','admin','Ingreso inicial'),
(13,3,1,200,'2025-02-13','admin','Ingreso inicial'),
(14,1,1,45,'2025-02-14','admin','Ingreso inicial'),
(15,2,1,55,'2025-02-15','admin','Ingreso inicial'),
(16,3,1,20,'2025-02-16','admin','Ingreso inicial'),
(17,1,1,18,'2025-02-16','admin','Ingreso inicial'),
(18,2,1,12,'2025-02-16','admin','Ingreso inicial'),
(19,1,1,22,'2025-02-17','admin','Ingreso inicial'),
(20,3,1,8,'2025-02-17','admin','Ingreso inicial'),
(21,1,1,75,'2025-02-18','admin','Ingreso inicial'),
(22,2,1,120,'2025-02-18','admin','Ingreso inicial'),
(23,3,1,40,'2025-02-19','admin','Ingreso inicial'),
(24,1,1,16,'2025-02-20','admin','Ingreso inicial'),
(25,2,1,14,'2025-02-21','admin','Ingreso inicial'),
(26,1,1,9,'2025-02-22','admin','Ingreso inicial'),
(27,3,1,130,'2025-02-22','admin','Ingreso inicial'),
(28,1,1,6,'2025-02-23','admin','Ingreso inicial'),
(29,2,1,48,'2025-02-24','admin','Ingreso inicial'),
(30,3,1,52,'2025-02-25','admin','Ingreso inicial');
GO

-- ================================
-- 18) AsistenciaClientes (varias asistencias entre 2025-01-01 y 2025-11-01)
-- Generamos varias filas por cliente (algunas aleatorias / ejemplo)
-- ================================
INSERT INTO AsistenciaClientes (idCliente, fecha) VALUES
-- Cliente 1 asistencias
(1,'2025-01-03'),(1,'2025-01-06'),(1,'2025-02-10'),(1,'2025-03-01'),(1,'2025-03-15'),
(1,'2025-04-02'),(1,'2025-05-07'),(1,'2025-06-10'),(1,'2025-07-05'),(1,'2025-09-20'),
(1,'2025-10-15'),(1,'2025-11-01'),
-- Cliente 2
(2,'2025-01-08'),(2,'2025-02-14'),(2,'2025-03-20'),(2,'2025-04-25'),(2,'2025-06-05'),
(2,'2025-07-07'),(2,'2025-08-12'),
-- Cliente 3
(3,'2025-01-10'),(3,'2025-02-11'),(3,'2025-03-13'),(3,'2025-04-14'),
-- Clientes 4..10 (una asistencia cada uno en distintos meses)
(4,'2025-01-20'),(5,'2025-02-02'),(6,'2025-03-12'),(7,'2025-03-15'),(8,'2025-04-01'),
(9,'2025-04-05'),(10,'2025-05-11'),
-- Clientes 11..20 (2-3 asistencias)
(11,'2025-01-30'),(11,'2025-02-28'),(12,'2025-02-14'),(12,'2025-03-20'),
(13,'2025-03-25'),(13,'2025-04-27'),(14,'2025-05-03'),(15,'2025-05-10'),
(16,'2025-06-01'),(17,'2025-06-10'),(18,'2025-07-15'),(19,'2025-08-05'),
(20,'2025-09-02'),
-- Clientes 21..30 (varias asistencias)
(21,'2025-01-17'),(21,'2025-02-17'),(21,'2025-03-17'),(22,'2025-02-20'),
(22,'2025-04-20'),(23,'2025-03-01'),(24,'2025-04-20'),(25,'2025-02-06'),
(26,'2025-03-01'),(27,'2025-05-07'),(28,'2025-06-16'),(29,'2025-07-25'),
(30,'2025-08-30');
GO

-- ================================
-- 19) TiposPago (efectivo, debito, QR, transferencia)
-- ================================
INSERT INTO TiposPago (descripcion) VALUES
('Efectivo'),('Debito'),('QR'),('Transferencia');
GO

-- ================================
-- 20) Pagos_ClienteMembresia
-- Creamos 1 pago por cada mes de asistencia desde ENERO hasta OCTUBRE 2025 para cada cliente
-- (ejemplo: pago mensual por suscripción; ajusta si quieres otros rangos)
-- ================================
-- Para acortar el script, insertamos pagos para 10 meses: 2025-01-01 .. 2025-10-01 (uno por mes)
DECLARE @c INT = 1;
WHILE @c <= 30
BEGIN
    INSERT INTO Pagos_ClienteMembresia (idCliente, idServicio, fecha, idTipoPago)
    VALUES (@c, 
            CASE WHEN @c % 8 = 0 THEN 8 ELSE (@c % 8) END, -- asigna servicio cíclico
            '2025-01-01', 2);
    INSERT INTO Pagos_ClienteMembresia (idCliente, idServicio, fecha, idTipoPago)
    VALUES (@c, CASE WHEN @c % 8 = 0 THEN 8 ELSE (@c % 8) END, '2025-02-01', 3);
    INSERT INTO Pagos_ClienteMembresia (idCliente, idServicio, fecha, idTipoPago)
    VALUES (@c, CASE WHEN @c % 8 = 0 THEN 8 ELSE (@c % 8) END, '2025-03-01', 1);
    INSERT INTO Pagos_ClienteMembresia (idCliente, idServicio, fecha, idTipoPago)
    VALUES (@c, CASE WHEN @c % 8 = 0 THEN 8 ELSE (@c % 8) END, '2025-04-01', 2);
    INSERT INTO Pagos_ClienteMembresia (idCliente, idServicio, fecha, idTipoPago)
    VALUES (@c, CASE WHEN @c % 8 = 0 THEN 8 ELSE (@c % 8) END, '2025-05-01', 4);
    INSERT INTO Pagos_ClienteMembresia (idCliente, idServicio, fecha, idTipoPago)
    VALUES (@c, CASE WHEN @c % 8 = 0 THEN 8 ELSE (@c % 8) END, '2025-06-01', 2);
    INSERT INTO Pagos_ClienteMembresia (idCliente, idServicio, fecha, idTipoPago)
    VALUES (@c, CASE WHEN @c % 8 = 0 THEN 8 ELSE (@c % 8) END, '2025-07-01', 1);
    INSERT INTO Pagos_ClienteMembresia (idCliente, idServicio, fecha, idTipoPago)
    VALUES (@c, CASE WHEN @c % 8 = 0 THEN 8 ELSE (@c % 8) END, '2025-08-01', 3);
    INSERT INTO Pagos_ClienteMembresia (idCliente, idServicio, fecha, idTipoPago)
    VALUES (@c, CASE WHEN @c % 8 = 0 THEN 8 ELSE (@c % 8) END, '2025-09-01', 2);
    INSERT INTO Pagos_ClienteMembresia (idCliente, idServicio, fecha, idTipoPago)
    VALUES (@c, CASE WHEN @c % 8 = 0 THEN 8 ELSE (@c % 8) END, '2025-10-01', 4);
    SET @c = @c + 1;
END
GO
-- Nota: el bloque anterior inserta 10 pagos/cliente (enero-octubre) -> 300 pagos en total.
-- Si tu entorno no permite batch con WHILE directamente en este script, reemplaza por múltiples INSERTs o ejecuta en SSMS.

-- ================================
-- 21) Facturas y Detalles_Factura (ventas de productos)
-- Generaremos algunas facturas y sus detalles para clientes distintos
-- ================================
-- Facturas (creamos varias)
INSERT INTO Facturas (numeroFactura, idCliente, fecha, idTipoPago, Total) VALUES
('F-2025-0001',1,'2025-02-10',2,2400.00),
('F-2025-0002',2,'2025-02-14',3,7500.00),
('F-2025-0003',3,'2025-03-01',1,1500.00),
('F-2025-0004',4,'2025-04-05',4,4200.00),
('F-2025-0005',5,'2025-05-12',2,12000.00);
GO

-- Detalles_Factura (líneas de cada factura)
INSERT INTO Detalles_Factura (idFactura, idProducto, cantidad, precioUnitario, subTotal) VALUES
(1,2,1,1500.00,1500.00),(1,21,1,900.00,900.00),
(2,3,1,7500.00,7500.00),
(3,10,1,900.00,900.00),(3,1,1,600.00,600.00),
(4,16,1,2400.00,2400.00),(4,8,1,1800.00,1800.00),
(5,5,1,12000.00,12000.00);
GO

-- ================================
-- 22) MovimientosStock por ventas (restas de stock por ventas anteriores)
-- ================================
-- Registramos ventas que reducen stock
INSERT INTO MovimientosStock (idProducto, idSucursal, idtipoMovimiento, cantidad, fechaMovimiento, usuario, observaciones) VALUES
(2,1,2,1,'2025-02-10','cajero','Venta factura F-2025-0001'),
(21,1,2,1,'2025-02-10','cajero','Venta factura F-2025-0001'),
(3,1,2,1,'2025-02-14','cajero','Venta factura F-2025-0002'),
(10,1,2,1,'2025-03-01','cajero','Venta factura F-2025-0003'),
(1,1,2,1,'2025-03-01','cajero','Venta factura F-2025-0003'),
(16,3,2,1,'2025-04-05','cajero','Venta factura F-2025-0004'),
(8,2,2,1,'2025-04-05','cajero','Venta factura F-2025-0004'),
(5,1,2,1,'2025-05-12','cajero','Venta factura F-2025-0005');

-- ================================
-- FIN del script de poblamiento
-- ================================

GO