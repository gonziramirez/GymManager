// src/components/Servicios/Servicios.tsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Button,
  Typography,
  Collapse,
  Paper,
  CircularProgress,
  Dialog,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Snackbar,
  Alert,
} from "@mui/material";
import ServicioCard from "./ServicioCard";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Scatter } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface ServicioDTO {
  idServicio: number;
  descripcion: string;
  precio?: number;
}

interface CantidadInscriptosDTO {
  idServicio: number;
  descripcion: string;
  cantidadInscriptos: number;
}

interface AsistenciaDTO {
  idAsistencia: number;
  idCliente: number;
  fecha: string;
}

interface ClienteDTO {
  idCliente: number;
  nombreCompleto: string;
}

interface OpenMeteoResponse {
  hourly: {
    time: string[];
    temperature_2m: number[];
  };
}

const Servicios: React.FC = () => {
  const [servicios, setServicios] = useState<ServicioDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [mostrarServicios, setMostrarServicios] = useState(true);
  const [mostrarInfo, setMostrarInfo] = useState(false);

  const [cantidadInscriptos, setCantidadInscriptos] = useState<CantidadInscriptosDTO[]>([]);
  const [loadingInfo, setLoadingInfo] = useState(false);
  const [errorInfo, setErrorInfo] = useState(false);

  const [asistencias, setAsistencias] = useState<AsistenciaDTO[]>([]);
  const [temperaturas, setTemperaturas] = useState<{ time: string[]; temperature_2m: number[] } | null>(null);
  const [loadingScatter, setLoadingScatter] = useState(false);
  const [errorScatter, setErrorScatter] = useState(false);

  const [servicioSeleccionado, setServicioSeleccionado] = useState<ServicioDTO | null>(null);
  const [modalAbierto, setModalAbierto] = useState(false);

  // 🔹 Estado para añadir alumnos
  const [mostrarAñadirAlumno, setMostrarAñadirAlumno] = useState(false);
  const [clientes, setClientes] = useState<ClienteDTO[]>([]);
  const [clienteSeleccionado, setClienteSeleccionado] = useState<number | "">("");
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  // Fetch servicios
  const fetchServicios = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await axios.get<ServicioDTO[]>("https://localhost:7115/api/Servicio/lista");
      setServicios(res.data || []);
    } catch (err) {
      console.error("Error al cargar servicios:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const fetchCantidadInscriptos = async () => {
    setLoadingInfo(true);
    setErrorInfo(false);
    try {
      const res = await axios.get<CantidadInscriptosDTO[]>("https://localhost:7115/api/Servicio/cantidad-inscriptos");
      setCantidadInscriptos(res.data || []);
    } catch (err) {
      console.error("Error al cargar cantidad de inscriptos:", err);
      setErrorInfo(true);
    } finally {
      setLoadingInfo(false);
    }
  };

  const fetchAsistencias = async () => {
    setLoadingScatter(true);
    setErrorScatter(false);
    try {
      const res = await axios.get<AsistenciaDTO[]>("https://localhost:7115/api/Cliente/last-3-months");
      setAsistencias(res.data || []);
    } catch (err) {
      console.error("Error al cargar asistencias:", err);
      setErrorScatter(true);
    } finally {
      setLoadingScatter(false);
    }
  };

  const fetchTemperaturas = async () => {
    setLoadingScatter(true);
    setErrorScatter(false);
    try {
      const lat = -31.4201;
      const lon = -64.1888;
      const res = await axios.get<OpenMeteoResponse>(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m&past_days=92&timezone=America/Argentina/Cordoba`
      );
      setTemperaturas(res.data.hourly);
    } catch (err) {
      console.error("Error al cargar temperaturas:", err);
      setErrorScatter(true);
    } finally {
      setLoadingScatter(false);
    }
  };

  // 🔹 Fetch clientes
  const fetchClientes = async () => {
    try {
      const res = await axios.get<ClienteDTO[]>("https://localhost:7115/api/Cliente");
      setClientes(res.data || []);
    } catch (err) {
      console.error("Error al cargar clientes", err);
    }
  };

  const toggleServicios = () => {
    setMostrarServicios(prev => !prev);
    setMostrarInfo(false);
  };

  const toggleInfo = () => {
    setMostrarInfo(prev => !prev);
    setMostrarServicios(false);
    if (!mostrarInfo) {
      fetchCantidadInscriptos();
      fetchAsistencias();
      fetchTemperaturas();
    }
  };

  const totalInscriptos = cantidadInscriptos.reduce((sum, s) => sum + s.cantidadInscriptos, 0);
  const barData = {
    labels: cantidadInscriptos.map(s => s.descripcion),
    datasets: [
      {
        label: "Porcentaje de Inscriptos",
        data: cantidadInscriptos.map(s => (totalInscriptos ? (s.cantidadInscriptos / totalInscriptos) * 100 : 0)),
        backgroundColor: cantidadInscriptos.map((_, idx) =>
          `hsl(${(idx * 360) / cantidadInscriptos.length}, 70%, 50%)`
        ),
        borderRadius: 5,
      },
    ],
  };

  const barOptions = {
    indexAxis: "y" as const,
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: true, text: "Porcentaje de Inscriptos por Servicio" },
      tooltip: {
        callbacks: {
          label: function (context: any) {
            const idx = context.dataIndex;
            const cantidad = cantidadInscriptos[idx]?.cantidadInscriptos ?? 0;
            const porcentaje = context.raw.toFixed(1);
            return `${porcentaje}% (${cantidad} inscriptos)`;
          },
        },
      },
    },
    scales: {
      x: { beginAtZero: true, max: 100, ticks: { callback: (val: number | string) => `${val}%` } },
      y: { ticks: { font: { size: 14 } } },
    },
  };

  const scatterData = {
    datasets: [
      {
        label: "Temp (°C) vs Hora asistencia",
        data: asistencias.map(a => {
          const fechaAsistencia = new Date(a.fecha);
          const hora = fechaAsistencia.getHours() + fechaAsistencia.getMinutes() / 60;
          let temp = NaN;
          if (temperaturas) {
            let closestIndex = -1;
            let minDiff = Number.MAX_VALUE;
            temperaturas.time.forEach((t, idx) => {
              const fechaHora = new Date(t);
              if (
                fechaHora.getFullYear() === fechaAsistencia.getFullYear() &&
                fechaHora.getMonth() === fechaAsistencia.getMonth() &&
                fechaHora.getDate() === fechaAsistencia.getDate()
              ) {
                const diff = Math.abs(fechaHora.getHours() + fechaHora.getMinutes() / 60 - hora);
                if (diff < minDiff) {
                  minDiff = diff;
                  closestIndex = idx;
                }
              }
            });
            if (closestIndex >= 0) temp = temperaturas.temperature_2m[closestIndex];
          }
          return { x: hora, y: temp };
        }),
        backgroundColor: "#ff5722",
      },
    ],
  };

  const scatterOptions = {
    responsive: true,
    plugins: { title: { display: true, text: `Temperatura vs Hora de asistencia últimos 3 meses` } },
    scales: {
      x: { title: { display: true, text: "Hora del día" }, min: 0, max: 24 },
      y: { title: { display: true, text: "Temperatura (°C)" } },
    },
  };

  const handleCardClick = (servicio: ServicioDTO) => {
    setServicioSeleccionado(servicio);
    setModalAbierto(true);
  };

  const handleCloseModal = () => {
    setModalAbierto(false);
    setServicioSeleccionado(null);
    setMostrarAñadirAlumno(false);
    setClienteSeleccionado("");
  };

  const handleAñadirAlumno = () => {
    if (!clienteSeleccionado || !servicioSeleccionado) return;
    // Aquí podrías hacer POST a backend para agregar alumno al servicio
    setSnackbarOpen(true);
    setMostrarAñadirAlumno(false);
    setClienteSeleccionado("");
  };

  useEffect(() => {
    fetchServicios();
  }, []);

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Panel de Servicios
      </Typography>

      <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
        <Button variant="contained" color={mostrarServicios ? "secondary" : "primary"} onClick={toggleServicios}>
          Clases
        </Button>
        <Button variant="contained" color={mostrarInfo ? "secondary" : "primary"} onClick={toggleInfo}>
          Asistencias
        </Button>
      </Box>

      {loading && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
          <CircularProgress />
        </Box>
      )}

      {!loading && !error && (
        <Collapse in={mostrarServicios}>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" }, gap: 2 }}>
            {servicios.map(servicio => (
              <ServicioCard key={servicio.idServicio} nombre={servicio.descripcion || "Sin nombre"} onClick={() => handleCardClick(servicio)} />
            ))}
          </Box>
        </Collapse>
      )}

      {!loading && error && (
        <Paper sx={{ p: 3, borderRadius: 2, mt: 2, textAlign: "center", backgroundColor: "#f5f5f5" }}>
          <Typography variant="h6" color="error">
            ❌ No se pudieron cargar los servicios
          </Typography>
        </Paper>
      )}

      <Collapse in={mostrarInfo}>
        {loadingInfo && <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}><CircularProgress /></Box>}

        {!loadingInfo && !errorInfo && cantidadInscriptos.length > 0 && <Paper sx={{ p: 3, borderRadius: 2, mt: 2, height: 400 }}><Bar data={barData} options={barOptions} /></Paper>}

        {!loadingInfo && errorInfo && <Paper sx={{ p: 3, borderRadius: 2, mt: 2, textAlign: "center", backgroundColor: "#f5f5f5" }}>
          <Typography variant="h6" color="error">❌ No se pudo cargar la información de inscriptos</Typography>
        </Paper>}

        {loadingScatter && <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}><CircularProgress /></Box>}

        {!loadingScatter && !errorScatter && asistencias.length > 0 && <Paper sx={{ p: 3, borderRadius: 2, mt: 2, height: 400 }}><Scatter data={scatterData} options={scatterOptions} /></Paper>}

        {!loadingScatter && errorScatter && <Paper sx={{ p: 3, borderRadius: 2, mt: 2, textAlign: "center", backgroundColor: "#f5f5f5" }}>
          <Typography variant="h6" color="error">❌ No se pudo cargar las temperaturas o asistencias</Typography>
        </Paper>}
      </Collapse>

      {/* Modal servicio */}
      <Dialog open={modalAbierto} onClose={handleCloseModal}>
        <Box sx={{ p: 3, minWidth: 350 }}>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            {servicioSeleccionado?.descripcion}
          </Typography>
          <Typography variant="body1" gutterBottom>
            Precio: {servicioSeleccionado?.precio ? `$${servicioSeleccionado.precio}` : "No disponible"}
          </Typography>
          <Typography variant="body2">ID Servicio: {servicioSeleccionado?.idServicio}</Typography>

          {/* Botón Añadir Alumno */}
          <Box sx={{ mt: 2 }}>
            <Button
              variant="outlined"
              onClick={() => {
                setMostrarAñadirAlumno(prev => !prev);
                if (!mostrarAñadirAlumno) fetchClientes();
              }}
            >
              Añadir nuevo alumno
            </Button>

            {mostrarAñadirAlumno && (
              <Box sx={{ mt: 2, display: "flex", gap: 2, flexDirection: { xs: "column", sm: "row" } }}>
                <FormControl sx={{ minWidth: 200 }}>
                  <InputLabel>Seleccionar alumno</InputLabel>
                  <Select
                    value={clienteSeleccionado}
                    label="Seleccionar alumno"
                    onChange={(e) => setClienteSeleccionado(Number(e.target.value))}
                  >
                    {clientes.map(c => (
                      <MenuItem key={c.idCliente} value={c.idCliente}>
                        {c.nombreCompleto}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <Button
                  variant="contained"
                  onClick={async () => {
                    if (clienteSeleccionado && servicioSeleccionado) {
                      try {
                        await axios.post("https://localhost:7115/api/Cliente/agregar", {
                          idCliente: clienteSeleccionado,
                          idServicio: servicioSeleccionado.idServicio
                        });
                        setSnackbarOpen(true);
                        setMostrarAñadirAlumno(false);
                        setClienteSeleccionado("");
                      } catch (err) {
                        console.error("Error al agregar alumno al servicio:", err);
                        alert("Error al agregar alumno. Ver consola.");
                      }
                    }
                  }}
                  disabled={clienteSeleccionado === ""}
                >
                  Aceptar
                </Button>
              </Box>
            )}
          </Box>

          <Box sx={{ mt: 2, display: "flex", justifyContent: "flex-end" }}>
            <Button onClick={handleCloseModal} variant="contained">Cerrar</Button>
          </Box>
        </Box>
      </Dialog>

{/* Snackbar */}
<Snackbar open={snackbarOpen} autoHideDuration={3000} onClose={() => setSnackbarOpen(false)}>
  <Alert severity="success" sx={{ width: "100%" }} onClose={() => setSnackbarOpen(false)}>
    Alumno agregado correctamente
  </Alert>
</Snackbar>
    </Box>
  );
};

export default Servicios;
