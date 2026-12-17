import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Box,
  CircularProgress,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import axios from "axios";
import {
  Chart as ChartJS,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Title,
} from "chart.js";
import { Scatter } from "react-chartjs-2";

ChartJS.register(LinearScale, PointElement, Tooltip, Legend, Title);

interface AsistenciaCliente {
  idAsistencia: number;
  idCliente: number;
  fecha: string;
}

interface DetalleAsistenciasMesProps {
  open: boolean;
  onClose: () => void;
  idCliente: number;
  month: number;
  year: number;
  clienteNombre: string;
  color: string; // 🎨 color heredado
}

const DetalleAsistenciasMes: React.FC<DetalleAsistenciasMesProps> = ({
  open,
  onClose,
  idCliente,
  month,
  year,
  clienteNombre,
  color,
}) => {
  const [loading, setLoading] = useState(false);
  const [asistencias, setAsistencias] = useState<AsistenciaCliente[]>([]);

  useEffect(() => {
    if (open) fetchAsistencias();
  }, [open]);

  const fetchAsistencias = async () => {
    setLoading(true);
    try {
      const response = await axios.get<AsistenciaCliente[]>(
        `https://localhost:7115/api/Cliente/AsistenciasPorMes/${idCliente}/${year}/${month}`
      );
      setAsistencias(response.data);
    } catch (err) {
      console.error("Error al obtener asistencias del mes:", err);
    } finally {
      setLoading(false);
    }
  };

  const puntos = asistencias.map((a) => {
    const fecha = new Date(a.fecha);
    return { x: fecha.getDate(), y: fecha.getHours() + fecha.getMinutes() / 60 };
  });

  const chartData = {
    datasets: [
      {
        label: "Asistencias",
        data: puntos,
        backgroundColor: color,
        pointRadius: 6,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: `Asistencias de ${clienteNombre} - ${new Date(
          year,
          month - 1
        ).toLocaleString("es-ES", { month: "long", year: "numeric" })}`,
      },
      legend: { display: false },
    },
    scales: {
      x: { title: { display: true, text: "Día del mes" }, min: 1, max: 31, ticks: { stepSize: 1 } },
      y: {
        title: { display: true, text: "Hora del día" },
        min: 0,
        max: 24,
        ticks: { stepSize: 2, callback: (v: any) => `${v}:00` },
      },
    },
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md" PaperProps={{ sx: { borderRadius: 3, p: 2 } }}>
      <IconButton onClick={onClose} sx={{ position: "absolute", right: 8, top: 8 }}>
        <CloseIcon />
      </IconButton>

      <DialogTitle sx={{ textAlign: "center", fontWeight: "bold" }}>
        Detalle de asistencias
      </DialogTitle>

      <DialogContent>
        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 5 }}>
            <CircularProgress />
          </Box>
        ) : asistencias.length === 0 ? (
          <Typography align="center" sx={{ py: 3 }}>
            No se registraron asistencias en este mes.
          </Typography>
        ) : (
          <Box sx={{ mt: 2 }}>
            <Scatter data={chartData} options={chartOptions} />
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default DetalleAsistenciasMes;
