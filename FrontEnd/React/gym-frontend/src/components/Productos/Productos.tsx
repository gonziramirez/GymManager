import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Button,
  Collapse,
  CircularProgress,
  TextField,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Paper,
  Typography,
} from "@mui/material";
import ProductoCard from "./ProductoCard";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface ProductoDTO {
  idProducto: number;
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
}

interface ProductoVendidoDTO {
  idProducto: number;
  descripcion: string;
  cantidadVendida: number;
}

const Productos: React.FC = () => {
  const [productos, setProductos] = useState<ProductoDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [busqueda, setBusqueda] = useState("");

  // 🔹 Estado para informes
  const [mostrarInforme, setMostrarInforme] = useState(false);
  const [mes, setMes] = useState(new Date().getMonth() + 1);
  const [anio, setAnio] = useState(new Date().getFullYear());
  const [productosVendidos, setProductosVendidos] = useState<ProductoVendidoDTO[]>([]);
  const [loadingInforme, setLoadingInforme] = useState(false);

  // 🔹 Fetch productos
  const fetchProductos = async () => {
    try {
      const response = await axios.get<ProductoDTO[]>(
        "https://localhost:7115/api/Producto/ConStock"
      );
      setProductos(response.data);
    } catch (err) {
      console.error("Error al cargar productos", err);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Fetch informe de productos vendidos
  const fetchInforme = async () => {
    setLoadingInforme(true);
    try {
      const res = await axios.get<ProductoVendidoDTO[]>(
        `https://localhost:7115/api/Producto/vendidos?mes=${mes}&anio=${anio}`
      );

      // Ordenar y tomar top 10
      const top10 = res.data
        .sort((a, b) => b.cantidadVendida - a.cantidadVendida)
        .slice(0, 10);

      setProductosVendidos(top10);
    } catch (err: any) {
      if (err.response && err.response.status === 404) {
        setProductosVendidos([]);
      } else {
        console.error("Error al cargar informe", err);
        setProductosVendidos([]);
      }
    } finally {
      setLoadingInforme(false);
    }
  };

  useEffect(() => {
    fetchProductos();
  }, []);

  // 🔹 Actualiza informe automáticamente cuando cambian mes o año
  useEffect(() => {
    if (mostrarInforme) {
      fetchInforme();
    }
  }, [mes, anio, mostrarInforme]);

  // 🔹 Filtrado dinámico
  const productosFiltrados = productos.filter((p) =>
    (p.descripcion ?? "").toLowerCase().includes(busqueda.toLowerCase())
  );

  // 🔹 Datos para Chart.js
  const chartData = {
    labels: productosVendidos.map((p) => p.descripcion),
    datasets: [
      {
        label: "Cantidad vendida",
        data: productosVendidos.map((p) => p.cantidadVendida),
        backgroundColor: "rgba(75, 192, 192, 0.6)",
      },
    ],
  };

  const chartOptions = {
    indexAxis: "y" as const,
    responsive: true,
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        text: `Top 10 productos más vendidos (${mes}/${anio})`,
      },
    },
    scales: {
      x: { beginAtZero: true, stepSize: 1 },
    },
  };

  // 🔹 Total de ventas del mes
  const totalVentasMes = productosVendidos.reduce(
    (total, prod) => total + prod.cantidadVendida,
    0
  );

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4 }}>
      {/* 🔹 Searchbar + botones */}
      <Box sx={{ display: "flex", alignItems: "center", mb: 2, gap: 2, flexWrap: "wrap" }}>
        <TextField
          label="Buscar producto..."
          variant="outlined"
          size="small"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        <Button
          variant="contained"
          onClick={() => setMostrarInforme(!mostrarInforme)}
        >
          {mostrarInforme ? "Volver a productos" : "Top Ventas"}
        </Button>
      </Box>

      {/* 🔹 Lista de productos con transición */}
      <Collapse in={!mostrarInforme} timeout={500}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" },
            gap: 2,
          }}
        >
          {productosFiltrados.map((prod) => (
            <ProductoCard key={prod.idProducto} producto={prod} />
          ))}
        </Box>
      </Collapse>

      {/* 🔹 Panel de informe */}
      <Collapse in={mostrarInforme} timeout={500}>
        <Paper elevation={3} sx={{ p: 3, mt: 4, borderRadius: 3 }}>
          <Box sx={{ display: "flex", gap: 2, mb: 2, flexWrap: "wrap" }}>
            <FormControl sx={{ minWidth: 120 }}>
              <InputLabel>Mes</InputLabel>
              <Select value={mes} label="Mes" onChange={(e) => setMes(Number(e.target.value))}>
                {Array.from({ length: 12 }, (_, i) => (
                  <MenuItem key={i + 1} value={i + 1}>
                    {new Date(0, i).toLocaleString("es", { month: "long" })}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl sx={{ minWidth: 120 }}>
              <InputLabel>Año</InputLabel>
              <Select value={anio} label="Año" onChange={(e) => setAnio(Number(e.target.value))}>
                {[2023, 2024, 2025].map((a) => (
                  <MenuItem key={a} value={a}>
                    {a}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

            {loadingInforme ? (
              <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
                <CircularProgress />
              </Box>
            ) : productosVendidos.length > 0 ? (
              <>
                <Box sx={{ maxWidth: 700, width: "100%", mx: "auto" }}>
                  <Bar data={chartData} options={chartOptions} />
                </Box>
                <Typography
                  variant="h6"
                  align="center"
                  sx={{ mt: 2, fontWeight: "bold" }}
                >
                  Total ventas del mes: {totalVentasMes}
                </Typography>
              </>
            ) : (
              <Typography align="center" color="text.secondary" mt={4}>
                No se encontraron productos vendidos para este periodo.
              </Typography>
            )}
        </Paper>
      </Collapse>
    </Box>
  );
};

export default Productos;
