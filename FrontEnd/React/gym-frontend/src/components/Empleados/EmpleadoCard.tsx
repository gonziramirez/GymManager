// src/components/Empleados/EmpleadoCard.tsx
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Box,
  Avatar,
  CircularProgress,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import axios from "axios";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

interface EmpleadoDTO {
  idEmpleado: number;
  nombre: string;
  apellido: string;
  rol: string;
  email?: string;
  imagenPerfil?: string;
}

interface SueldoDTO {
  fechaInicio: string;
  monto: number;
}

interface EmpleadoCardProps {
  open: boolean;
  onClose: () => void;
  empleado: EmpleadoDTO | null;
}

const EmpleadoCard: React.FC<EmpleadoCardProps> = ({ open, onClose, empleado }) => {
  const [sueldos, setSueldos] = useState<SueldoDTO[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!empleado) return;

    const fetchSueldos = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get<SueldoDTO[]>(
          `https://localhost:7115/api/Empleado/${empleado.idEmpleado}/sueldos`
        );

        // Ordenar por fecha ascendente (enero → diciembre)
        const sueldosOrdenados = response.data.sort(
          (a, b) => new Date(a.fechaInicio).getTime() - new Date(b.fechaInicio).getTime()
        );

        setSueldos(sueldosOrdenados);
      } catch (err) {
        console.error("Error al obtener sueldos:", err);
        setError("No se pudieron obtener los sueldos del empleado.");
      } finally {
        setLoading(false);
      }
    };

    fetchSueldos();
  }, [empleado]);

  if (!empleado) return null;

  // --- Datos para gráfico lineal
  const mesesLabels = sueldos.map((s) =>
    new Date(s.fechaInicio).toLocaleDateString("es-AR", { month: "short" })
  );
  const montos = sueldos.map((s) => s.monto);

  // --- Cálculo de variación promedio mensual (promedio de incrementos)
  const variaciones: number[] = [];
  for (let i = 1; i < sueldos.length; i++) {
    const anterior = sueldos[i - 1].monto;
    const actual = sueldos[i].monto;
    variaciones.push(((actual - anterior) / anterior) * 100);
  }
  const variacionPromedio =
    variaciones.length > 0
      ? Number((variaciones.reduce((a, b) => a + b, 0) / variaciones.length).toFixed(2))
      : 0;

  // --- Total acumulado de sueldos
  const totalAcumulado = montos.reduce((a, b) => a + b, 0);

  const chartData = {
    labels: mesesLabels,
    datasets: [
      {
        label: "Monto cobrado",
        data: montos,
        borderColor: "#1976d2",
        backgroundColor: "rgba(25, 118, 210, 0.3)",
        tension: 0.3,
        fill: true,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top" as const },
      title: { display: true, text: "Sueldos mensuales" },
      tooltip: {
        callbacks: {
          label: function (context: any) {
            return `Monto: $${context.parsed.y.toLocaleString()}`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        ticks: {
          callback: function (value: any) {
            return `$${value.toLocaleString()}`;
          },
        },
      },
    },
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{ sx: { borderRadius: 3, p: 3 } }}
    >
      <IconButton
        onClick={onClose}
        sx={{ position: "absolute", right: 8, top: 8, color: (theme) => theme.palette.grey[500] }}
      >
        <CloseIcon />
      </IconButton>

      <DialogTitle sx={{ textAlign: "center", fontWeight: "bold" }}>
        {empleado.nombre} {empleado.apellido}
      </DialogTitle>

      <DialogContent>
        <Box sx={{ display: "flex", gap: 2, mb: 3, alignItems: "center" }}>
          <Avatar
            src={empleado.imagenPerfil ?? "/default-profile.jpg"}
            alt="Perfil"
            sx={{ width: 80, height: 80, border: "2px solid #1976d2" }}
          />
          <Box>
            <Typography><strong>ID:</strong> {empleado.idEmpleado}</Typography>
            <Typography><strong>Nombre:</strong> {empleado.nombre}</Typography>
            <Typography><strong>Apellido:</strong> {empleado.apellido}</Typography>
            <Typography><strong>Rol:</strong> {empleado.rol}</Typography>
            <Typography><strong>Email:</strong> {empleado.email ?? "-"}</Typography>
          </Box>
        </Box>

        {/* 🔹 Gráfico lineal */}
        <Box sx={{ mt: 3 }}>
          {loading ? (
            <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
              <CircularProgress />
            </Box>
          ) : error ? (
            <Typography color="error" align="center">
              {error}
            </Typography>
          ) : sueldos.length === 0 ? (
            <Typography align="center" color="#777">
              No hay información de sueldos disponible.
            </Typography>
          ) : (
            <Line data={chartData} options={chartOptions} />
          )}
        </Box>

        {/* 🔹 Variación promedio mensual */}
        {sueldos.length > 1 && (
          <Box sx={{ mt: 2, textAlign: "center" }}>
            <Typography variant="body1">
              <strong>Promedio de aumento mensual:</strong> {variacionPromedio} %
            </Typography>
          </Box>
        )}

        {/* 🔹 Total acumulado */}
        {sueldos.length > 0 && (
          <Box sx={{ mt: 1, textAlign: "center" }}>
            <Typography variant="body1">
              <strong>Total acumulado cobrado:</strong> ${totalAcumulado.toLocaleString()}
            </Typography>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default EmpleadoCard;
