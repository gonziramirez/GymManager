// src/components/Empleados/Empleados.tsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Alert,
  TextField,
  Collapse,
} from "@mui/material";
import EmpleadoCard from "./EmpleadoCard";

interface EmpleadoDTO {
  idEmpleado: number;
  nombre: string;
  apellido: string;
  rol: string;
  email?: string;
  imagenPerfil?: string;
}

const Empleados: React.FC = () => {
  const [empleados, setEmpleados] = useState<EmpleadoDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busqueda, setBusqueda] = useState("");
  const [mostrarTabla, setMostrarTabla] = useState(true);

  const [empleadoSeleccionado, setEmpleadoSeleccionado] = useState<EmpleadoDTO | null>(null);
  const [openEmpleadoCard, setOpenEmpleadoCard] = useState(false);

  // 🔹 Obtener lista de empleados desde el backend
  const fetchEmpleados = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get<EmpleadoDTO[]>(
        "https://localhost:7115/api/Empleado/lista"
      );
      if (response.data && response.data.length > 0) setEmpleados(response.data);
      else setError("No se encontraron empleados.");
    } catch (err) {
      console.error("Error al cargar empleados:", err);
      setError("Error al obtener los empleados.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmpleados();
  }, []);

  // 🔹 Filtrado por búsqueda
  const empleadosFiltrados = empleados.filter(
    (e) =>
      `${e.nombre} ${e.apellido}`.toLowerCase().includes(busqueda.toLowerCase()) ||
      e.rol.toLowerCase().includes(busqueda.toLowerCase())
  );

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom fontWeight="bold">
        Gestión de Empleados
      </Typography>

      {/* 🔹 Buscador */}
      <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
        <TextField
          label="Buscar empleado..."
          variant="outlined"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
        <Box sx={{ flexGrow: 1 }} />
      </Box>

      <Collapse in={mostrarTabla}>
        <TableContainer
          component={Paper}
          elevation={4}
          sx={{ borderRadius: 3, overflow: "hidden" }}
        >
          <Table>
            <TableHead sx={{ backgroundColor: "primary.main" }}>
              <TableRow>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>ID</TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>Nombre</TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>Apellido</TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>Rol</TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>Email</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {empleadosFiltrados.map((emp) => (
                <TableRow
                  key={emp.idEmpleado}
                  hover
                  sx={{ cursor: "pointer" }}
                  onClick={() => {
                    setEmpleadoSeleccionado(emp);
                    setOpenEmpleadoCard(true);
                  }}
                >
                  <TableCell>{emp.idEmpleado}</TableCell>
                  <TableCell>{emp.nombre}</TableCell>
                  <TableCell>{emp.apellido}</TableCell>
                  <TableCell>{emp.rol}</TableCell>
                  <TableCell>{emp.email || "-"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Collapse>

      {/* 🔹 Modal del empleado seleccionado */}
      <EmpleadoCard
        open={openEmpleadoCard}
        onClose={() => setOpenEmpleadoCard(false)}
        empleado={empleadoSeleccionado}
      />
    </Box>
  );
};

export default Empleados;
