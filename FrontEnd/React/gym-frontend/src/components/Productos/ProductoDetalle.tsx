// src/components/Productos/ProductoDetalle.tsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  CircularProgress,
  Backdrop,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Paper,
} from "@mui/material";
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

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface ProductoDTO {
  idProducto: number;
  nombre: string;
  descripcion: string;
  precio: number;
}

interface ProductoDetalleProps {
  open: boolean;
  onClose: () => void;
  producto: ProductoDTO | null;
}

const ProductoDetalle: React.FC<ProductoDetalleProps> = ({ open, onClose, producto }) => {
  const [ventas, setVentas] = useState<Record<string, number>>({});
  const [selectedYear, setSelectedYear] = useState<number>(2025);
  const [selectedMonth, setSelectedMonth] = useState<number>(11);
  const [loading, setLoading] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [stock, setStock] = useState<number | null>(null);

  // 🔹 Obtener ventas diarias
  useEffect(() => {
    if (!producto || !open) return;

    const fetchVentas = async () => {
      setLoading(true);
      try {
        const res = await axios.get<Record<string, number>>(
          `https://localhost:7115/api/Producto/ventas-por-dia/${producto.idProducto}/${selectedYear}/${selectedMonth}`
        );
        setVentas(res.data);
      } catch (error) {
        console.error("Error al obtener ventas:", error);
        setVentas({});
      } finally {
        setLoading(false);
      }
    };

    fetchVentas();
  }, [producto, open, selectedYear, selectedMonth]);

  // 🔹 Obtener stock actual
  useEffect(() => {
    if (!producto || !open) return;

    const fetchStock = async () => {
      try {
        const res = await axios.get<number>(
          `https://localhost:7115/api/Producto/stock/${producto.idProducto}`
        );
        setStock(res.data);
      } catch (error) {
        console.error("Error al obtener stock:", error);
        setStock(null);
      }
    };

    fetchStock();
  }, [producto, open]);

  if (!producto) return null;

  const dias = Object.keys(ventas);
  const unidades = Object.values(ventas);

  // 🧮 Calcular promedio mensual
  const promedioMensual =
    unidades.length > 0 ? unidades.reduce((a, b) => a + b, 0) / unidades.length : 0;
  const promedioArray = unidades.map(() => promedioMensual);

  const chartData = {
    labels: dias,
    datasets: [
      {
        label: `Ventas diarias (${selectedMonth}/${selectedYear})`,
        data: unidades,
        fill: false,
        borderColor: "rgba(75,192,192,1)",
        backgroundColor: "rgba(75,192,192,0.3)",
        tension: 0.3,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
      {
        label: "Promedio mensual",
        data: promedioArray,
        fill: false,
        borderColor: "rgba(150,150,150,0.8)",
        borderDash: [6, 6],
        pointRadius: 0,
        tension: 0,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top" as const },
    },
    scales: {
      x: { grid: { display: false } },
      y: { beginAtZero: true, ticks: { stepSize: 1 } },
    },
  };

  // 🎨 Color del texto de stock según cantidad
  const getStockColor = (stock: number | null) => {
    if (stock === null) return "text.secondary";
    if (stock <= 10) return "error.main";
    if (stock <= 15) return "warning.main";
    return "success.main";
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
      PaperProps={{ sx: { borderRadius: 3, p: 2 } }}
    >
      <DialogTitle textAlign="center" fontWeight="bold" sx={{ mb: 1 }}>
        {producto.nombre}
      </DialogTitle>

      <DialogContent sx={{ p: 3 }}>
        <Box
          display="flex"
          flexDirection={{ xs: "column", md: "row" }}
          gap={4}
          alignItems="stretch"
        >
          {/* 🖼 Imagen e info del producto */}
          <Box
            flex={1}
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="flex-start"
            sx={{ textAlign: "center" }}
          >
            <Box
              component="img"
              src={
                !imageError
                  ? `/Productos/imagenes/${producto.idProducto}.jpg`
                  : `/Productos/imagenes/default.jpg`
              }
              alt={producto.nombre}
              onError={() => setImageError(true)}
              sx={{
                width: "100%",
                maxWidth: 250,
                height: "auto",
                borderRadius: 2,
                boxShadow: 3,
                mb: 2,
                objectFit: "cover",
              }}
            />
            <Typography variant="h6" fontWeight="bold">
              ${producto.precio.toFixed(2)}
            </Typography>

            {/* 🧮 Stock actual */}
            <Typography
              variant="body1"
              sx={{
                mt: 1,
                fontWeight: "bold",
                color: getStockColor(stock),
              }}
            >
              {stock !== null ? `Stock actual: ${stock}` : "Cargando stock..."}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              mt={1}
              sx={{ maxWidth: 300, textAlign: "justify" }}
            >
              {producto.descripcion}
            </Typography>
          </Box>

          {/* 📊 Filtros y gráfico */}
          <Box flex={2} display="flex" flexDirection="column" gap={2}>
            <Box display="flex" gap={2} justifyContent="center">
              <FormControl sx={{ minWidth: 120 }}>
                <InputLabel>Mes</InputLabel>
                <Select
                  value={selectedMonth}
                  label="Mes"
                  onChange={(e) => setSelectedMonth(Number(e.target.value))}
                >
                  {Array.from({ length: 12 }, (_, i) => (
                    <MenuItem key={i + 1} value={i + 1}>
                      {new Date(0, i).toLocaleString("es", { month: "long" })}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl sx={{ minWidth: 120 }}>
                <InputLabel>Año</InputLabel>
                <Select
                  value={selectedYear}
                  label="Año"
                  onChange={(e) => setSelectedYear(Number(e.target.value))}
                >
                  {[2023, 2024, 2025].map((a) => (
                    <MenuItem key={a} value={a}>
                      {a}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>

            <Paper
              elevation={3}
              sx={{
                p: 2.5,
                borderRadius: 3,
                backgroundColor: "background.paper",
              }}
            >
              <Box sx={{ height: 320 }}>
                {Object.keys(ventas).length > 0 ? (
                  <Line data={chartData} options={chartOptions} />
                ) : (
                  <Typography align="center" color="text.secondary" mt={8}>
                    No hay datos de ventas para este mes.
                  </Typography>
                )}
              </Box>
            </Paper>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ justifyContent: "center", pb: 2 }}>
        <Button onClick={onClose} variant="contained">
          Cerrar
        </Button>
      </DialogActions>

      {/* 🔄 Loader con fondo difuminado */}
      <Backdrop
        open={loading}
        sx={{ color: "#fff", zIndex: 9999, backdropFilter: "blur(4px)" }}
      >
        <CircularProgress color="inherit" />
      </Backdrop>
    </Dialog>
  );
};

export default ProductoDetalle;
