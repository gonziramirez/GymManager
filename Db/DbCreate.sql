CREATE DATABASE Gimnasio1;
GO

USE Gimnasio1;
GO

-- 0) Agregar nuevo profesor/empleado
CREATE TABLE Sucursales(
	idSucursal INT IDENTITY PRIMARY KEY,
	dirCalle NVARCHAR(30),
	dirNumero NVARCHAR(5),
	latitud NVARCHAR(20),
	longitud NVARCHAR(20),
)

CREATE TABLE Roles(
	idRol INT IDENTITY PRIMARY KEY,
	descripcion NVARCHAR(20)
)

CREATE TABLE Empleados(
	idEmpleado INT IDENTITY PRIMARY KEY,
	dni NVARCHAR(10),
	nombre NVARCHAR(20),
	apellido NVARCHAR(20),
	telefono NVARCHAR(20),
	dirCalle NVARCHAR(20),
	dirNumero NVARCHAR(5),
	contraseña NVARCHAR(200),
	idRol INT,
	FOREIGN KEY(idRol) REFERENCES Roles(idRol)
)

CREATE TABLE Sueldos(
	idSueldo INT IDENTITY PRIMARY KEY,
	idEmpleado INT,
	monto MONEY NOT NULL,
	fechaInicio DATETIME NOT NULL,
	FOREIGN KEY(idEmpleado) REFERENCES Empleados(idEmpleado)
)

CREATE TABLE Detalles_EmpleadoSucursal(
	idDetalle INT IDENTITY PRIMARY KEY,
	idEmpleado INT,
	idSucursal INT,
	FOREIGN KEY(idEmpleado) REFERENCES Empleados(idEmpleado),
	FOREIGN KEY(idSucursal) REFERENCES Sucursales(idSucursal)
)

-- 1) Agregar nuevo alumno/cliente

CREATE TABLE TipoSangre(
	idTipoSangre INT IDENTITY PRIMARY KEY,
	descripcion NVARCHAR(5)
)

CREATE TABLE Clientes(
	idCliente INT IDENTITY PRIMARY KEY,
	dni NVARCHAR(10),
	nombre NVARCHAR(20),
	apellido NVARCHAR(20),
	telefono NVARCHAR(20),
	email NVARCHAR(50),
	dirCalle NVARCHAR(20),
	dirNumero NVARCHAR(5),
	idTipoSangre INT,
	contraseña NVARCHAR(200),
	FOREIGN KEY(idTipoSangre) REFERENCES TipoSangre(idTipoSangre)
)

CREATE TABLE Inscripciones(
	idInscripcion INT IDENTITY PRIMARY KEY,
	idCliente INT,
	idSucursal INT,
	fecha DATETIME DEFAULT GETDATE(),
	FOREIGN KEY(idCliente) REFERENCES Clientes(idCliente),
	FOREIGN KEY(idSucursal) REFERENCES Sucursales(idSucursal)
)

--2) Agregar cliente a alguna clase/servicio

CREATE TABLE Servicios(
	idServicio INT IDENTITY PRIMARY KEY,
	descripcion NVARCHAR(20),
	precio MONEY
)

CREATE TABLE Detalles_HorarioServicio(
	idDetalle INT IDENTITY PRIMARY KEY,
	idServicio INT,
	dia INT,
	horaInicio TIME,
	horaFinT TIME,
	FOREIGN KEY(idServicio) REFERENCES Servicios(idServicio)
)

CREATE TABLE Detalles_ServicioSucursal(
	iddetalle INT IDENTITY PRIMARY KEY,
	idServicio INT,
	idSucursal INT,
	FOREIGN KEY(idServicio) REFERENCES Servicios(idServicio),
	FOREIGN KEY(idSucursal) REFERENCES Sucursales(idSucursal)
)

CREATE TABLE Detalles_Clienteservicio(
	idDetalle INT IDENTITY PRIMARY KEY,
	idCliente INT,
	idServicio INT,
	fecha DATETIME DEFAULT GETDATE(),
	FOREIGN KEY(idServicio) REFERENCES Servicios(idServicio),
	FOREIGN KEY(idCliente) REFERENCES Clientes(idCliente)
)

-- 3) Productos

CREATE TABLE Proveedores(
	idProveedor INT IDENTITY PRIMARY KEY,
	razonSocial NVARCHAR(100),
	cuit NVARCHAR(20),
	telefono NVARCHAR(20),
	email NVARCHAR(50),
	direccion NVARCHAR(150),
    fechaAlta DATETIME DEFAULT GETDATE()
)

CREATE TABLE Productos(
	idProducto INT IDENTITY PRIMARY KEY,
	descripcion NVARCHAR(20),
	descripcionLarga NVARCHAR(100),
	precio MONEY,
	estado BIT DEFAULT 1,
	fechaAlta DATETIME DEFAULT GETDATE()
)

CREATE TABLE Detalles_ProveedorProducto (
	idDetalle INT IDENTITY PRIMARY KEY,
    idProveedor INT NOT NULL,
    idProducto INT NOT NULL,
    precioCompra DECIMAL(10,2) NOT NULL,
    fechaUltimaCompra DATETIME,
    FOREIGN KEY (idProveedor) REFERENCES Proveedores(idProveedor),
    FOREIGN KEY (idProducto) REFERENCES Productos(idProducto)
)

CREATE TABLE Stock (
    idStock INT IDENTITY PRIMARY KEY,
    idProducto INT NOT NULL,
    idSucursal INT NOT NULL,
    cantidad INT NOT NULL CHECK (cantidad >= 0),
    fechaActualizacion DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (idProducto) REFERENCES Productos(idProducto),
    FOREIGN KEY (idSucursal) REFERENCES Sucursales(idSucursal)
)

CREATE TABLE TiposMovimineto(
	idtipoMovimiento INT IDENTITY PRIMARY KEY,
	descripcion NVARCHAR(20)
)

CREATE TABLE MovimientosStock (
    idMovimiento INT IDENTITY PRIMARY KEY,
    idProducto INT,
    idSucursal INT,
    idtipoMovimiento INT,
    cantidad INT,
    fechaMovimiento DATETIME DEFAULT GETDATE(),
    usuario NVARCHAR(100),                 
    observaciones NVARCHAR(255),
	FOREIGN KEY(idProducto) REFERENCES Productos(idProducto),
    FOREIGN KEY(idSucursal) REFERENCES Sucursales(idSucursal),
	FOREIGN KEY(idtipoMovimiento) REFERENCES TiposMovimineto(idtipoMovimiento)
)

-- 4) Control de asistencia

CREATE TABLE AsistenciaClientes(
	idAsistencia INT IDENTITY PRIMARY KEY,
	idCliente INT,
	fecha DATETIME DEFAULT GETDATE(),
	FOREIGN KEY(idCliente) REFERENCES Clientes(idCliente)
)

-- 5) Control de pagos membresía

CREATE TABLE TiposPago(
	idTipoPago INT IDENTITY PRIMARY KEY,
	descripcion NVARCHAR(20)
)

CREATE TABLE Pagos_ClienteMembresia(
	idPago INT IDENTITY PRIMARY KEY,
	idCliente INT,
	idServicio INT,
	fecha DATETIME DEFAULT GETDATE(),
	idTipoPago INT,
	FOREIGN KEY(idCliente) REFERENCES Clientes(idCliente),
	FOREIGN KEY(idServicio) REFERENCES Servicios(idServicio),
	FOREIGN KEY(idTipoPago) REFERENCES TiposPago(idTipoPago)
)


-- 6) Control de pagos Productos

CREATE TABLE Facturas(
	idFactura INT IDENTITY PRIMARY KEY,
	numeroFactura NVARCHAR(20),
	idCliente INT,
	fecha DATETIME DEFAULT GETDATE(),
	idTipoPago INT,
	Total MONEY
	FOREIGN KEY(idCliente) REFERENCES Clientes(idCliente),
	FOREIGN KEY(idTipoPago) REFERENCES TiposPago(idTipoPago)
)

CREATE TABLE Detalles_Factura(
	idDetalle INT IDENTITY PRIMARY KEY,
	idFactura INT,
	idProducto INT,
	cantidad INT,
	precioUnitario MONEY,
	subTotal MONEY,
	FOREIGN KEY(idFactura) REFERENCES Facturas(idFactura),
	FOREIGN KEY(idProducto) REFERENCES Productos(idProducto)
)

-- 7) Rutinas

CREATE TABLE Musculos(
	idMusculo INT IDENTITY PRIMARY KEY,
	descripcion NVARCHAR(20)
);
GO

CREATE TABLE Ejercicios(
	idEjercicio INT IDENTITY PRIMARY KEY,
	descripcion NVARCHAR(20),
	idMusculo INT,
	FOREIGN KEY(idMusculo) REFERENCES Musculos(idMusculo)
);
GO

CREATE TABLE Rutinas(
	idRutina INT IDENTITY PRIMARY KEY,
	idCliente INT,
	idEmpleado INT,
	fecha DATETIME DEFAULT GETDATE(),
	FOREIGN KEY(idCliente) REFERENCES Clientes(idCliente),
	FOREIGN KEY(idEmpleado) REFERENCES Empleados(idEmpleado)
);
GO

CREATE TABLE Detalles_EjercicioRutina(
	idDetalle INT IDENTITY PRIMARY KEY,
	idRutina INT,
	idEjercicio INT,
	dia NVARCHAR(15),
	series INT,
	repeticiones INT,
	RM INT,
	FOREIGN KEY(idRutina) REFERENCES Rutinas(idRutina),
	FOREIGN KEY(idEjercicio) REFERENCES Ejercicios(idEjercicio)
);
GO