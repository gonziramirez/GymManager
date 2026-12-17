USE Gimnasio1;
GO

--Devuelve todas las ventas de productos desde hoy hasta una fecha elegida
CREATE OR ALTER PROCEDURE sp_VentasProductos_RangoFechas
    @FechaDesde DATETIME,
    @FechaHasta DATETIME
AS
BEGIN
    SET NOCOUNT ON;

    SELECT 
        f.idFactura,
        f.numeroFactura,
        c.nombre + ' ' + c.apellido AS Cliente,
        pr.descripcion AS Producto,
        df.cantidad,
        df.precioUnitario,
        df.subTotal,
        f.Total AS TotalFactura,
        f.fecha
    FROM Facturas f
    INNER JOIN Clientes c ON f.idCliente = c.idCliente
    INNER JOIN Detalles_Factura df ON f.idFactura = df.idFactura
    INNER JOIN Productos pr ON df.idProducto = pr.idProducto
    WHERE f.fecha BETWEEN @FechaDesde AND @FechaHasta
    ORDER BY f.fecha DESC;
END;
GO

--Top 10 artículos más vendidos del último mes
CREATE OR ALTER FUNCTION fn_Top10_ProductosMasVendidosUltimoMes()
RETURNS TABLE
AS
RETURN
(
    SELECT TOP 10 
        pr.idProducto,
        pr.descripcion AS Producto,
        SUM(df.cantidad) AS CantidadVendida,
        SUM(df.subTotal) AS TotalVendido
    FROM Detalles_Factura df
    INNER JOIN Productos pr ON df.idProducto = pr.idProducto
    INNER JOIN Facturas f ON df.idFactura = f.idFactura
    WHERE f.fecha >= DATEADD(MONTH, -1, GETDATE())
    GROUP BY pr.idProducto, pr.descripcion
    ORDER BY CantidadVendida DESC
);
GO

--Los 3 clientes con mayor concurrencia
CREATE VIEW vw_Top3_ClientesMayorConcurrencia
AS
SELECT TOP 3
    c.idCliente,
    c.nombre + ' ' + c.apellido AS Cliente,
    COUNT(a.idAsistencia) AS CantidadAsistencias
FROM AsistenciaClientes a
INNER JOIN Clientes c ON a.idCliente = c.idCliente
GROUP BY c.idCliente, c.nombre, c.apellido
ORDER BY CantidadAsistencias DESC;
GO


/*(VIEW)Lista de los servicios con la cantidad de inscriptos totales, la asistencia del día, 
la media de asistencias diaria, ordenados por cantidad de inscriptos.*/
CREATE OR ALTER VIEW vw_ResumenServicios
AS
SELECT 
    s.idServicio,
    s.descripcion AS Servicio,

    -- Total de inscriptos al servicio
    COUNT(DISTINCT dcs.idCliente) AS TotalInscriptos,

    -- Asistencias del día actual (clientes que asistieron hoy y están inscriptos en ese servicio)
    (
        SELECT COUNT(a.idAsistencia)
        FROM AsistenciaClientes a
        INNER JOIN Detalles_Clienteservicio dcs2 ON a.idCliente = dcs2.idCliente
        WHERE 
            dcs2.idServicio = s.idServicio
            AND CONVERT(DATE, a.fecha) = CONVERT(DATE, GETDATE())
    ) AS AsistenciasHoy,

    -- Promedio de asistencias diarias (correctamente calculado)
    (
        SELECT CAST(AVG(CAST(Diarias.Cantidad AS FLOAT)) AS DECIMAL(10,2))
        FROM (
            SELECT CONVERT(DATE, a2.fecha) AS Dia, COUNT(*) AS Cantidad
            FROM AsistenciaClientes a2
            INNER JOIN Detalles_Clienteservicio d2 ON a2.idCliente = d2.idCliente
            WHERE d2.idServicio = s.idServicio
            GROUP BY CONVERT(DATE, a2.fecha)
        ) AS Diarias
    ) AS MediaAsistenciasDiaria

FROM Servicios s
LEFT JOIN Detalles_Clienteservicio dcs ON s.idServicio = dcs.idServicio
GROUP BY s.idServicio, s.descripcion;
GO

--Devuelve los 5 días con más concurrencia, con total de asistencias y promedio diario.
CREATE FUNCTION fn_Top5_DiasMayorConcurrencia()
RETURNS TABLE
AS
RETURN
(
    SELECT TOP 5
        CONVERT(DATE, a.fecha) AS Fecha,
        COUNT(a.idAsistencia) AS TotalAsistencias,
        CAST(AVG(COUNT(a.idAsistencia)) OVER() AS DECIMAL(10,2)) AS PromedioDiario
    FROM AsistenciaClientes a
    WHERE a.fecha >= DATEADD(DAY, -7, GETDATE())
    GROUP BY CONVERT(DATE, a.fecha)
    ORDER BY TotalAsistencias DESC
);
GO

-- Devuelve las 5 horas con mas asistencias, mostrando tambien el promedio por hora
CREATE PROCEDURE sp_Top5_HorasMayorConcurrencia
AS
BEGIN
    SET NOCOUNT ON;

    WITH AsistenciasUltimos7 AS (
        SELECT 
            DATEPART(HOUR, fecha) AS Hora,
            COUNT(idAsistencia) AS Cantidad
        FROM AsistenciaClientes
        WHERE fecha >= DATEADD(DAY, -7, GETDATE())
        GROUP BY DATEPART(HOUR, fecha)
    )
    SELECT TOP 5
        Hora,
        Cantidad AS TotalAsistencias,
        CAST(AVG(Cantidad) OVER() AS DECIMAL(10,2)) AS PromedioPorHora
    FROM AsistenciasUltimos7
    ORDER BY TotalAsistencias DESC;
END;
GO


-- Informe asistencia de Cliente
/*
UltimaAsistencia ------->	Última fecha y hora registrada
TotalAsistencias ------->	Cantidad total de asistencias (histórico)
TotalAsistenciasMes ---->	Cantidad de asistencias en el mes/año seleccionados
HoraFavorita ----------->	Hora (entera) en la que más asistió ese mes/año
*/
CREATE OR ALTER FUNCTION fn_ResumenAsistenciaCliente
(
    @idCliente INT,
    @Mes INT,
    @Anio INT
)
RETURNS TABLE
AS
RETURN
(
    SELECT 
        -- Última fecha de asistencia
        (SELECT TOP 1 a1.fecha
         FROM AsistenciaClientes a1
         WHERE a1.idCliente = @idCliente
         ORDER BY a1.fecha DESC) AS UltimaAsistencia,

        -- Total histórico de asistencias
        (SELECT COUNT(*)
         FROM AsistenciaClientes a2
         WHERE a2.idCliente = @idCliente) AS TotalAsistencias,

        -- Total de asistencias en el mes/año elegido
        (SELECT COUNT(*)
         FROM AsistenciaClientes a3
         WHERE a3.idCliente = @idCliente
           AND MONTH(a3.fecha) = @Mes
           AND YEAR(a3.fecha) = @Anio) AS TotalAsistenciasMes,

        -- Hora de ingreso favorita (la más repetida)
        (SELECT TOP 1 DATEPART(HOUR, a4.fecha) AS HoraFavorita
         FROM AsistenciaClientes a4
         WHERE a4.idCliente = @idCliente
           AND MONTH(a4.fecha) = @Mes
           AND YEAR(a4.fecha) = @Anio
         GROUP BY DATEPART(HOUR, a4.fecha)
         ORDER BY COUNT(*) DESC, HoraFavorita ASC) AS HoraFavorita
);
GO