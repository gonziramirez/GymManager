import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Typography,
  CircularProgress,
  Box,
  IconButton,
  Tooltip,
  Avatar,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip as ChartTooltip,
  Legend,
} from "chart.js";
import DetalleAsistenciasMes from "./DetalleAsistenciasMes";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, ChartTooltip, Legend);

interface ClienteDTO {
  idCliente: number;
  nombre: string;
  apellido: string;
  imagenPerfil?: string;
}

interface ResumenAsistenciaClienteDTO {
  ultimaAsistencia: string | null;
  totalAsistencias: number;
}

interface AsistenciaMensualDTO {
  mes: number;
  cantidad: number;
}

interface PagoDTO {
  fecha: string;
  servicio: string;
  tipoPago: string;
}

interface ClienteCardProps {
  open: boolean;
  onClose: () => void;
  cliente: ClienteDTO | null;
}

const seasonalColors = [
  "rgba(255, 99, 132, 0.7)", "rgba(255, 99, 132, 0.7)", "rgba(255, 159, 64, 0.7)",
  "rgba(255, 159, 64, 0.7)", "rgba(255, 159, 64, 0.7)", "rgba(54, 162, 235, 0.7)",
  "rgba(54, 162, 235, 0.7)", "rgba(54, 162, 235, 0.7)", "rgba(255, 206, 86, 0.7)",
  "rgba(255, 206, 86, 0.7)", "rgba(255, 206, 86, 0.7)", "rgba(255, 99, 132, 0.7)",
];

const ClienteCard: React.FC<ClienteCardProps> = ({ open, onClose, cliente }) => {
  const [resumen, setResumen] = useState<ResumenAsistenciaClienteDTO | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [asistenciasMensuales, setAsistenciasMensuales] = useState<AsistenciaMensualDTO[]>([]);
  const [loadingGrafico, setLoadingGrafico] = useState(false);
  const [openDetalle, setOpenDetalle] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);
  const [estadoPago, setEstadoPago] = useState<"Habilitado" | "No habilitado" | null>(null);
  const [fechaUltimoPago, setFechaUltimoPago] = useState<string | null>(null);

  const meses = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

  useEffect(() => {
    if (cliente && open) {
      fetchResumen(cliente.idCliente);
      fetchEstadoPago(cliente.idCliente);
      fetchAsistenciasMensuales(cliente.idCliente);
    }
  }, [cliente, open]);

  const fetchResumen = async (idCliente: number) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get<ResumenAsistenciaClienteDTO>(
        `https://localhost:7115/api/Cliente/Resumen?idCliente=${idCliente}`
      );
      setResumen(response.data);
    } catch (err) {
      setError("No se pudieron obtener los datos de asistencia.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchAsistenciasMensuales = async (idCliente: number) => {
    setLoadingGrafico(true);
    const year = new Date().getFullYear();
    try {
      const response = await axios.get<AsistenciaMensualDTO[]>(
        `https://localhost:7115/api/Cliente/AsistenciasMensuales/${idCliente}/${year}`
      );
      setAsistenciasMensuales(response.data);
    } catch (err) {
      console.error("Error al obtener asistencias mensuales", err);
    } finally {
      setLoadingGrafico(false);
    }
  };

  const fetchEstadoPago = async (idCliente: number) => {
    try {
      const response = await axios.get<PagoDTO[]>(`https://localhost:7115/api/Cliente/${idCliente}/pagos`);
      if (response.data && response.data.length > 0) {
        const pagosOrdenados = response.data.sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime());
        const lastPago = new Date(pagosOrdenados[0].fecha);
        setFechaUltimoPago(lastPago.toLocaleDateString() + " " + lastPago.toLocaleTimeString());
        const hoy = new Date();
        const diffMeses = (hoy.getFullYear() - lastPago.getFullYear()) * 12 + (hoy.getMonth() - lastPago.getMonth());
        setEstadoPago(diffMeses <= 1 ? "Habilitado" : "No habilitado");
      } else {
        setEstadoPago("No habilitado");
        setFechaUltimoPago(null);
      }
    } catch (err) {
      console.error("Error al obtener pagos", err);
      setEstadoPago(null);
      setFechaUltimoPago(null);
    }
  };

  const chartData = {
    labels: meses,
    datasets: [
      {
        label: "Cantidad de asistencias",
        data: asistenciasMensuales.map((a) => a.cantidad),
        backgroundColor: seasonalColors,
        borderColor: seasonalColors.map((c) => c.replace("0.7", "1")),
        borderWidth: 1,
      },
    ],
  };

  const handleBarClick = (_: any, elements: any[]) => {
    if (!elements.length) return;
    const index = elements[0].index;
    setSelectedMonth(index + 1);
    setOpenDetalle(true);
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top" as const },
      title: { display: true, text: "Asistencias mensuales" },
    },
    scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } },
    onClick: handleBarClick,
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        fullWidth
        maxWidth="md"
        PaperProps={{ sx: { borderRadius: "16px", p: 2, transition: "all 0.3s ease" } }}
      >
        <IconButton
          onClick={onClose}
          sx={{ position: "absolute", right: 8, top: 8, color: (theme) => theme.palette.grey[500] }}
        >
          <CloseIcon />
        </IconButton>

        <DialogTitle sx={{ fontWeight: "bold", textAlign: "center", mb: 1 }}>
          {cliente ? `${cliente.nombre} ${cliente.apellido}` : "Cliente"}
        </DialogTitle>

        <DialogContent>
          {loading ? (
            <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
              <CircularProgress />
            </Box>
          ) : error ? (
            <Typography color="error" align="center">
              {error}
            </Typography>
          ) : resumen ? (
            <Box sx={{ mt: 2, display: "flex", gap: 2, flexDirection: "column" }}>
              <Box sx={{ display: "flex", gap: 2 }}>
                <Avatar
                  src={cliente?.imagenPerfil ?? "/default-profile.jpg"}
                  alt="Perfil"
                  sx={{ width: 80, height: 80, border: "2px solid #1976d2" }}
                />
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body1" sx={{ mb: 1 }}>
                    <strong>Último ingreso:</strong>{" "}
                    {resumen.ultimaAsistencia
                      ? new Date(resumen.ultimaAsistencia).toLocaleString()
                      : "Sin registros"}
                  </Typography>

                  <Typography variant="body1" sx={{ mb: 1, fontWeight: "bold" }}>
                    <strong>Último pago:</strong>{" "}
                    {fechaUltimoPago ? fechaUltimoPago : "Sin pagos registrados"}
                  </Typography>

                </Box>
              </Box>
              <Box
                sx={{
                  mt: 3,
                  p: 2,
                  border: "1px solid #ddd",
                  borderRadius: 2,
                  backgroundColor: "#fafafa",
                }}
              >
                {loadingGrafico ? (
                  <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
                    <CircularProgress />
                  </Box>
                ) : (
                  <Bar data={chartData} options={chartOptions} />
                )}
              </Box>
            </Box>
          ) : (
            <Typography align="center">No hay datos disponibles.</Typography>
          )}
        </DialogContent>
      </Dialog>

      {selectedMonth && cliente && (
        <DetalleAsistenciasMes
          open={openDetalle}
          onClose={() => setOpenDetalle(false)}
          idCliente={cliente.idCliente}
          month={selectedMonth}
          year={new Date().getFullYear()}
          clienteNombre={`${cliente.nombre} ${cliente.apellido}`}
          color={seasonalColors[selectedMonth - 1]}
        />
      )}
    </>
  );
};

export default ClienteCard;
