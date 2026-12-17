# GymManager

Sistema de gestión para una franquicia de gimnasios: clientes y membresías, asistencias, clases, ventas y stock de productos, y sueldos de empleados.

**Demo online:** https://gonziramirez.github.io/GymManager/ (contraseña de acceso: `1234`)

> La demo corre solo con el front end y usa datos de ejemplo cargados en el navegador (`src/mockFallback.ts`). No hay base de datos ni API conectadas en la versión online.

**Stack:** SQL Server · .NET / C# (API REST, Entity Framework, JWT) · React + TypeScript · Material UI · Chart.js

Proyecto integrador de Bases de Datos I (UTN FRC), hecho en equipo y con ayuda de IA.

> Configuración: antes de correr el back end completo, ajustar la cadena de conexión y la clave `Jwt:Key` en `Back-Prog-Gym/appsettings.json`. Los valores del repo son de ejemplo.

---

## Estructura del proyecto

El sistema resuelve la gestión integral de una franquicia de gimnasios (clientes, membresías, asistencias, clases/servicios, ventas de productos, control de stock y liquidación de sueldos) dividido en tres capas:

* **Base de datos (`Db/`, SQL Server):**
  * `DbCreate.sql`: modelo relacional normalizado de 27 tablas, con claves primarias/foráneas y restricciones de integridad.
  * `DbPobladosql.sql`: datos iniciales de sucursales, clientes, servicios, productos, pagos, ventas, empleados y asistencias.
  * `DbFunciones.sql`: vistas, funciones y procedimientos almacenados usados para reportes e indicadores.
* **Backend (`Back-Prog-Gym/` y `Backend_SaasGimnasio/`, .NET / C#):** API REST bajo `https://localhost:7115/api/...` (Cliente, Servicio, Producto, Empleado) conectada a SQL Server con Entity Framework.
* **Frontend (`FrontEnd/React/gym-frontend/`):** React + TypeScript + Material UI + Chart.js, con panel lateral (Clientes, Servicios, Productos, Empleados).

## Cómo ejecutarlo

### Opción A: solo el frontend (modo autónomo)
El frontend incluye datos de respaldo (`src/mockFallback.ts`), así que se puede probar sin SQL Server:

1. Abrir una terminal en `FrontEnd/React/gym-frontend`.
2. `npm install`
3. `npm start`
4. Abrir http://localhost:3000 e ingresar la contraseña `1234`.

### Opción B: full-stack (SQL Server + API .NET + React)
1. En SQL Server Management Studio ejecutar en orden: `Db/DbCreate.sql`, `Db/DbPobladosql.sql` y `Db/DbFunciones.sql`.
2. Configurar `ConnectionStrings` en `Back-Prog-Gym/appsettings.json` apuntando a tu instancia local.
3. Ejecutar la API con `dotnet run` (https://localhost:7115) y luego el frontend en http://localhost:3000.

## Módulos

* **Clientes (`/clientes`):** alta y filtro de socios, historial de asistencias, gráfico de pagos vs. impagos con días de atraso.
* **Servicios (`/servicios`):** inscriptos por disciplina y cruce de temperatura (API pública Open-Meteo) con asistencias de los últimos 3 meses.
* **Productos (`/productos`):** catálogo con alertas de stock, ventas diarias vs. promedio mensual y ranking de ventas.
* **Empleados (`/empleados`):** plantel por rol, historial de sueldos y variación salarial promedio.
