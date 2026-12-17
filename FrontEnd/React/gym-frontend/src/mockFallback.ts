import axios from "axios";

// Modo demo: fuera de localhost no se intenta llamar a la API real,
// se usan directamente los datos de respaldo de abajo.
(axios as any).interceptors.request.use((config: any) => {
  const enLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname);
  if (!enLocal && config.url && config.url.includes("localhost:7115")) {
    return Promise.reject(Object.assign(new Error("Modo demo"), { config }));
  }
  return config;
});

const haceNDiasISO = (dias: number, hora = 18) => {
  const d = new Date();
  d.setDate(d.getDate() - dias);
  d.setHours(hora, 15, 0, 0);
  return d.toISOString();
};

let clientesDB = [
  {
    idCliente: 1,
    nombreCompleto: "Lucas Fernández",
    dni: "38451209",
    telefono: "3515123401",
    email: "lucas.fernandez@gmail.com",
    tipoSangre: "O+",
    ultimaFechaPago: haceNDiasISO(12, 10).slice(0, 10),
  },
  {
    idCliente: 2,
    nombreCompleto: "Valentina Gómez",
    dni: "40129874",
    telefono: "3515123402",
    email: "valen.gomez@gmail.com",
    tipoSangre: "A+",
    ultimaFechaPago: haceNDiasISO(8, 11).slice(0, 10),
  },
  {
    idCliente: 3,
    nombreCompleto: "Mateo Rodríguez",
    dni: "39210455",
    telefono: "3515123403",
    email: "mateo.rodriguez@gmail.com",
    tipoSangre: "B+",
    ultimaFechaPago: haceNDiasISO(75, 16).slice(0, 10),
  },
  {
    idCliente: 4,
    nombreCompleto: "Camila López",
    dni: "41876543",
    telefono: "3515123404",
    email: "camila.lopez@gmail.com",
    tipoSangre: "O-",
    ultimaFechaPago: haceNDiasISO(15, 9).slice(0, 10),
  },
  {
    idCliente: 5,
    nombreCompleto: "Julián Martínez",
    dni: "37543210",
    telefono: "3515123405",
    email: "julian.martinez@gmail.com",
    tipoSangre: "AB+",
    ultimaFechaPago: haceNDiasISO(95, 17).slice(0, 10),
  },
  {
    idCliente: 6,
    nombreCompleto: "Sofía Pérez",
    dni: "42309812",
    telefono: "3515123406",
    email: "sofia.perez@gmail.com",
    tipoSangre: "A-",
    ultimaFechaPago: haceNDiasISO(5, 19).slice(0, 10),
  },
];

const tiposSangreDB = [
  { idTipoSangre: 1, descripcion: "O+" },
  { idTipoSangre: 2, descripcion: "O-" },
  { idTipoSangre: 3, descripcion: "A+" },
  { idTipoSangre: 4, descripcion: "A-" },
  { idTipoSangre: 5, descripcion: "B+" },
  { idTipoSangre: 6, descripcion: "AB+" },
];

const impagosDB = [
  {
    idCliente: 3,
    nombreCompleto: "Mateo Rodríguez",
    servicio: "Musculación Libre",
    ultimoPago: haceNDiasISO(75, 16).slice(0, 10),
  },
  {
    idCliente: 5,
    nombreCompleto: "Julián Martínez",
    servicio: "CrossFit / Funcional",
    ultimoPago: haceNDiasISO(95, 17).slice(0, 10),
  },
];

const serviciosDB = [
  { idServicio: 1, descripcion: "Musculación Libre", precio: 28000 },
  { idServicio: 2, descripcion: "CrossFit / Funcional", precio: 32000 },
  { idServicio: 3, descripcion: "Spinning Indoor", precio: 24000 },
  { idServicio: 4, descripcion: "Boxeo Recreativo", precio: 26000 },
  { idServicio: 5, descripcion: "Yoga & Stretching", precio: 22000 },
];

const cantidadInscriptosDB = [
  { idServicio: 1, descripcion: "Musculación Libre", cantidadInscriptos: 48 },
  { idServicio: 2, descripcion: "CrossFit / Funcional", cantidadInscriptos: 31 },
  { idServicio: 3, descripcion: "Spinning Indoor", cantidadInscriptos: 22 },
  { idServicio: 4, descripcion: "Boxeo Recreativo", cantidadInscriptos: 19 },
  { idServicio: 5, descripcion: "Yoga & Stretching", cantidadInscriptos: 15 },
];

const productosDB = [
  {
    idProducto: 1,
    nombre: "Toalla Inteligente Deportiva",
    descripcion: "Toalla de secado rápido para entrenar al aire libre",
    precio: 6500,
    stock: 38,
  },
  {
    idProducto: 2,
    nombre: "Botella Deportiva 750ml",
    descripcion: "Botella con pico retráctil, libre de BPA",
    precio: 14500,
    stock: 24,
  },
  {
    idProducto: 3,
    nombre: "Guantes de Boxeo",
    descripcion: "Guantes de entrenamiento con cierre de velcro",
    precio: 38000,
    stock: 9,
  },
  {
    idProducto: 4,
    nombre: "Banda Elástica de Resistencia",
    descripcion: "Banda de látex para dominadas y movilidad",
    precio: 12000,
    stock: 17,
  },
  {
    idProducto: 5,
    nombre: "Proteína Whey 910g",
    descripcion: "Suplemento proteico sabor chocolate",
    precio: 34500,
    stock: 14,
  },
  {
    idProducto: 6,
    nombre: "Barra Proteica",
    descripcion: "Barra energética con proteínas sabor banana",
    precio: 2400,
    stock: 60,
  },
];

const empleadosDB = [
  {
    idEmpleado: 1,
    nombre: "Martín",
    apellido: "Sosa",
    rol: "Entrenador Musculación",
    email: "martin.sosa@gymmanager.com",
  },
  {
    idEmpleado: 2,
    nombre: "Carolina",
    apellido: "Vega",
    rol: "Recepcionista",
    email: "carolina.vega@gymmanager.com",
  },
  {
    idEmpleado: 3,
    nombre: "Diego",
    apellido: "Navarro",
    rol: "Instructor CrossFit",
    email: "diego.navarro@gymmanager.com",
  },
  {
    idEmpleado: 4,
    nombre: "Florencia",
    apellido: "Ruiz",
    rol: "Administración",
    email: "florencia.ruiz@gymmanager.com",
  },
];

axios.interceptors.response.use(
  (response) => response,
  (error) => {
    const config = error?.config;
    if (!config || !config.url || !config.url.includes("localhost:7115")) {
      return Promise.reject(error);
    }

    const url = config.url;
    const method = (config.method || "get").toLowerCase();
    let data: any = [];

    if (url.includes("/api/Cliente/Resumen")) {
      const id = Number(new URL(url).searchParams.get("idCliente") || 1);
      data = {
        idCliente: id,
        ultimaAsistencia: haceNDiasISO(1, 18),
        totalAsistencias: 42 + id * 3,
      };
    } else if (url.includes("/api/Cliente/AsistenciasMensuales")) {
      data = [
        { mes: 1, cantidad: 14 },
        { mes: 2, cantidad: 16 },
        { mes: 3, cantidad: 12 },
        { mes: 4, cantidad: 18 },
        { mes: 5, cantidad: 15 },
        { mes: 6, cantidad: 11 },
        { mes: 7, cantidad: 10 },
        { mes: 8, cantidad: 13 },
        { mes: 9, cantidad: 17 },
        { mes: 10, cantidad: 19 },
        { mes: 11, cantidad: 16 },
        { mes: 12, cantidad: 0 },
      ];
    } else if (url.includes("/api/Cliente/AsistenciasPorMes")) {
      data = [
        { fecha: haceNDiasISO(20, 18) },
        { fecha: haceNDiasISO(16, 18) },
        { fecha: haceNDiasISO(12, 19) },
        { fecha: haceNDiasISO(8, 18) },
        { fecha: haceNDiasISO(3, 18) },
      ];
    } else if (url.match(/\/api\/Cliente\/\d+\/pagos/)) {
      data = [
        {
          fecha: haceNDiasISO(10, 10),
          servicio: "Musculación Libre",
          tipoPago: "Transferencia",
        },
        {
          fecha: haceNDiasISO(40, 11),
          servicio: "Musculación Libre",
          tipoPago: "Efectivo",
        },
      ];
    } else if (url.includes("/api/Cliente/Impagos")) {
      data = impagosDB;
    } else if (url.includes("/api/Cliente/last-3-months")) {
      data = Array.from({ length: 30 }, (_, i) => ({
        idAsistencia: i + 1,
        idCliente: (i % 6) + 1,
        fecha: haceNDiasISO(i * 2 + 1, 8 + (i % 13)),
      }));
    } else if (url.includes("/api/Cliente/agregar")) {
      data = { ok: true, message: "Alumno inscripto correctamente" };
    } else if (url.endsWith("/api/Cliente") && method === "post") {
      const body = typeof config.data === "string" ? JSON.parse(config.data) : config.data;
      const tipoObj = tiposSangreDB.find((t) => t.idTipoSangre === Number(body?.idTipoSangre));
      const nuevo = {
        idCliente: clientesDB.length + 1,
        nombreCompleto: `${body?.nombre || "Nuevo"} ${body?.apellido || "Cliente"}`,
        dni: body?.dni || "40000000",
        telefono: body?.telefono || "3515000000",
        email: body?.email || "cliente@gym.com",
        tipoSangre: tipoObj ? tipoObj.descripcion : "O+",
        ultimaFechaPago: new Date().toISOString().slice(0, 10),
      };
      clientesDB = [...clientesDB, nuevo];
      data = nuevo;
    } else if (url.endsWith("/api/Cliente")) {
      data = clientesDB;
    } else if (url.includes("/api/Sistema/TipoSangre")) {
      data = tiposSangreDB;
    } else if (url.includes("/api/Servicio/lista")) {
      data = serviciosDB;
    } else if (url.includes("/api/Servicio/cantidad-inscriptos")) {
      data = cantidadInscriptosDB;
    } else if (url.includes("/api/Producto/ConStock")) {
      data = productosDB;
    } else if (url.includes("/api/Producto/vendidos")) {
      data = [
        { idProducto: 6, descripcion: "Barra Proteica", cantidadVendida: 64 },
        { idProducto: 1, descripcion: "Toalla Inteligente Deportiva", cantidadVendida: 39 },
        { idProducto: 2, descripcion: "Botella Deportiva 750ml", cantidadVendida: 31 },
        { idProducto: 5, descripcion: "Proteína Whey 910g", cantidadVendida: 12 },
        { idProducto: 4, descripcion: "Banda Elástica de Resistencia", cantidadVendida: 9 },
      ];
    } else if (url.includes("/api/Producto/ventas-por-dia")) {
      data = {
        "2": 4,
        "5": 7,
        "9": 5,
        "14": 9,
        "18": 6,
        "23": 8,
        "27": 5,
      };
    } else if (url.includes("/api/Producto/stock/")) {
      const id = Number(url.split("/").pop() || 1);
      const prod = productosDB.find((p) => p.idProducto === id);
      data = prod ? prod.stock : 25;
    } else if (url.includes("/api/Empleado/lista")) {
      data = empleadosDB;
    } else if (url.includes("/sueldos")) {
      data = [
        { fechaInicio: "2026-07-01T00:00:00", monto: 720000 },
        { fechaInicio: "2026-08-01T00:00:00", monto: 750000 },
        { fechaInicio: "2026-09-01T00:00:00", monto: 780000 },
        { fechaInicio: "2026-10-01T00:00:00", monto: 810000 },
        { fechaInicio: "2026-11-01T00:00:00", monto: 850000 },
      ];
    }

    return Promise.resolve({
      data,
      status: 200,
      statusText: "OK",
      headers: {},
      config,
    });
  }
);
