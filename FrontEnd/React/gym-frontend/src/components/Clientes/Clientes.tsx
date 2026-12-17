// src/components/Clientes/Clientes.tsx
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
  Button,
  TextField,
  Modal,
  Fade,
  Backdrop,
  Collapse,
  Snackbar,
  Alert as MuiAlert,
} from "@mui/material";
import ClienteCard from "./ClienteCard";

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

interface ClienteDTO {
  idCliente: number;
  nombreCompleto: string;
  dni: string;
  telefono: string;
  email: string;
  tipoSangre: string;
  ultimaFechaPago?: string;
}

interface TipoSangre {
  idTipoSangre: number;
  descripcion: string;
}

interface ClienteNuevoDTO {
  dni: string;
  nombre: string;
  apellido: string;
  telefono: string;
  email: string;
  dirCalle: string;
  dirNumero: string;
  idTipoSangre: number | null;
}

interface ClienteImpago {
  idCliente: number;
  nombreCompleto: string;
  servicio: string;
  ultimoPago: string;
}

const Clientes: React.FC = () => {
  const [clientes, setClientes] = useState<ClienteDTO[]>([]);
  const [tiposSangre, setTiposSangre] = useState<TipoSangre[]>([]);
  const [impagos, setImpagos] = useState<ClienteImpago[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busqueda, setBusqueda] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [mostrarTabla, setMostrarTabla] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error",
  });

  const [nuevoCliente, setNuevoCliente] = useState<ClienteNuevoDTO>({
    dni: "",
    nombre: "",
    apellido: "",
    telefono: "",
    email: "",
    dirCalle: "",
    dirNumero: "",
    idTipoSangre: null,
  });

  const [openCard, setOpenCard] = useState(false);
  const [selectedCliente, setSelectedCliente] = useState<ClienteDTO | null>(null);
  const [openInformes, setOpenInformes] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [clientesResp, tiposResp, impagosResp] = await Promise.all([
          axios.get<ClienteDTO[]>("https://localhost:7115/api/Cliente"),
          axios.get<TipoSangre[]>("https://localhost:7115/api/Sistema/TipoSangre"),
          axios.get<ClienteImpago[]>("https://localhost:7115/api/Cliente/Impagos"),
        ]);
        setClientes(clientesResp.data);
        setTiposSangre(tiposResp.data);
        setImpagos(impagosResp.data);
      } catch (err) {
        console.error(err);
        setError("Error al obtener los datos.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const clientesFiltrados = clientes.filter(
    (c) =>
      c.nombreCompleto?.toLowerCase().includes(busqueda.toLowerCase()) ||
      c.dni.includes(busqueda)
  );

  const totalClientes = clientes.length;
  const clientesPagaron = totalClientes - impagos.length;

  const dataPagos = {
    labels: ["Pagos", "Impagos"],
    datasets: [
      {
        label: "Clientes",
        data: [clientesPagaron, impagos.length],
        backgroundColor: ["#4caf50", "#f44336"],
        borderRadius: 5,
        barThickness: 30,
      },
    ],
  };

  const optionsPagos = {
    indexAxis: "y" as const,
    responsive: true,
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        text: "Estado de pagos de clientes este mes",
        font: { size: 16 },
      },
      tooltip: {
        callbacks: {
          label: function (context: any) {
            return `${context.raw} clientes`;
          },
        },
      },
    },
    scales: {
      x: { beginAtZero: true },
      y: { ticks: { font: { size: 14 } } },
    },
  };

  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
        <CircularProgress />
      </Box>
    );
  if (error)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom fontWeight="bold">
        Gestión de Clientes
      </Typography>

      <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
        <Button
          variant="contained"
          color="primary"
          onClick={() => setMostrarTabla(!mostrarTabla)}
        >
          {mostrarTabla ? "Ocultar Tabla" : "Mostrar Tabla"}
        </Button>
        <Button variant="contained" color="success" onClick={() => setModalOpen(true)}>
          Agregar nuevo cliente
        </Button>
        <Button
          variant="contained"
          color="secondary"
          onClick={() => setOpenInformes(true)}
        >
          Informe Morosidad
        </Button>
      </Box>

      <Collapse in={mostrarTabla}>
        <TextField
          label="Buscar cliente..."
          variant="outlined"
          fullWidth
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          sx={{ mb: 2 }}
        />
        <TableContainer component={Paper} elevation={4} sx={{ borderRadius: 3, overflow: "hidden" }}>
          <Table>
            <TableHead sx={{ backgroundColor: "primary.main" }}>
              <TableRow>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>ID</TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>Nombre Completo</TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>DNI</TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>Teléfono</TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>Email</TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>Tipo de Sangre</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {clientesFiltrados.map((c) => (
                <TableRow key={c.idCliente} hover>
                  <TableCell>{c.idCliente}</TableCell>
                  <TableCell
                    sx={{ cursor: "pointer", color: "primary.main", fontWeight: "bold" }}
                    onClick={() => {
                      setSelectedCliente(c);
                      setOpenCard(true);
                    }}
                  >
                    {c.nombreCompleto}
                  </TableCell>
                  <TableCell>{c.dni}</TableCell>
                  <TableCell>{c.telefono}</TableCell>
                  <TableCell>{c.email}</TableCell>
                  <TableCell>{c.tipoSangre}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Collapse>

      {/* Modal Informes */}
      <Modal
        open={openInformes}
        onClose={() => setOpenInformes(false)}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{ backdrop: { timeout: 500 } }}
      >
        <Fade in={openInformes}>
          <Box
            sx={{
              position: "absolute" as const,
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 900,
              maxHeight: "90vh",
              overflowY: "auto",
              bgcolor: "background.paper",
              boxShadow: 24,
              p: 4,
              borderRadius: 2,
            }}
          >
            <Typography variant="h6" textAlign="center" mb={2}>
              Informes de Clientes
            </Typography>

            <Bar data={dataPagos} options={optionsPagos} height={200} />

            <Box mt={4}>
              <Typography variant="subtitle1" fontWeight="bold" mb={1}>
                Clientes que no han pagado este mes:
              </Typography>
              {impagos.length === 0 ? (
                <Typography>Ninguno ✅</Typography>
              ) : (
                <Box
                  sx={{
                    maxHeight: 200,
                    overflowY: "auto",
                    border: "1px solid #ddd",
                    borderRadius: 1,
                    p: 1,
                  }}
                >
                  <ul style={{ margin: 0, paddingLeft: "20px" }}>
                    {impagos.map((c) => {
                      const diasSinPago = Math.floor(
                        (new Date().getTime() - new Date(c.ultimoPago).getTime()) /
                          (1000 * 60 * 60 * 24)
                      );
                      return (
                        <li key={c.idCliente}>
                          {c.nombreCompleto} - {c.servicio} - {diasSinPago} días desde el último pago
                        </li>
                      );
                    })}
                  </ul>
                </Box>
              )}
            </Box>
          </Box>
        </Fade>
      </Modal>

      {/* Modal Agregar Nuevo Cliente */}
<Modal
  open={modalOpen}
  onClose={() => setModalOpen(false)}
  closeAfterTransition
  slots={{ backdrop: Backdrop }}
  slotProps={{ backdrop: { timeout: 500 } }}
>
  <Fade in={modalOpen}>
    <Box
      sx={{
        position: "absolute" as const,
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: 500,
        bgcolor: "background.paper",
        boxShadow: 24,
        p: 4,
        borderRadius: 2,
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 2,
      }}
    >
      <Typography
        variant="h6"
        mb={2}
        textAlign="center"
        sx={{ gridColumn: "1 / -1" }}
      >
        Agregar Nuevo Cliente
      </Typography>

      <TextField
        label="Nombre"
        fullWidth
        margin="normal"
        value={nuevoCliente.nombre}
        onChange={(e) =>
          setNuevoCliente({ ...nuevoCliente, nombre: e.target.value })
        }
      />
      <TextField
        label="Apellido"
        fullWidth
        margin="normal"
        value={nuevoCliente.apellido}
        onChange={(e) =>
          setNuevoCliente({ ...nuevoCliente, apellido: e.target.value })
        }
      />
      <TextField
        label="DNI"
        fullWidth
        margin="normal"
        value={nuevoCliente.dni}
        onChange={(e) =>
          setNuevoCliente({ ...nuevoCliente, dni: e.target.value })
        }
      />
      <TextField
        label="Teléfono"
        fullWidth
        margin="normal"
        value={nuevoCliente.telefono}
        onChange={(e) =>
          setNuevoCliente({ ...nuevoCliente, telefono: e.target.value })
        }
      />
      <TextField
        label="Email"
        fullWidth
        margin="normal"
        value={nuevoCliente.email}
        onChange={(e) =>
          setNuevoCliente({ ...nuevoCliente, email: e.target.value })
        }
      />
      <TextField
        label="Calle"
        fullWidth
        margin="normal"
        value={nuevoCliente.dirCalle}
        onChange={(e) =>
          setNuevoCliente({ ...nuevoCliente, dirCalle: e.target.value })
        }
      />
      <TextField
        label="Número"
        fullWidth
        margin="normal"
        value={nuevoCliente.dirNumero}
        onChange={(e) =>
          setNuevoCliente({ ...nuevoCliente, dirNumero: e.target.value })
        }
      />
      <TextField
        label="ID Tipo de Sangre"
        type="number"
        fullWidth
        margin="normal"
        value={nuevoCliente.idTipoSangre ?? ""}
        onChange={(e) =>
          setNuevoCliente({
            ...nuevoCliente,
            idTipoSangre: Number(e.target.value),
          })
        }
      />

      <Box
        sx={{ gridColumn: "1 / -1", display: "flex", justifyContent: "flex-end", gap: 1, mt: 2 }}
      >
        <Button
          variant="contained"
          onClick={async () => {
            if (!nuevoCliente.nombre || !nuevoCliente.apellido || !nuevoCliente.dni) {
              setSnackbar({
                open: true,
                message: "Completa los campos requeridos",
                severity: "error",
              });
              return;
            }

            try {
              await axios.post("https://localhost:7115/api/Cliente", nuevoCliente);

              setSnackbar({
                open: true,
                message: "Cliente agregado correctamente",
                severity: "success",
              });

              setModalOpen(false);

              setNuevoCliente({
                dni: "",
                nombre: "",
                apellido: "",
                telefono: "",
                email: "",
                dirCalle: "",
                dirNumero: "",
                idTipoSangre: null,
              });

              const clientesResp = await axios.get<ClienteDTO[]>(
                "https://localhost:7115/api/Cliente"
              );
              setClientes(clientesResp.data);
            } catch (err) {
              console.error(err);
              setSnackbar({
                open: true,
                message: "Error al agregar cliente",
                severity: "error",
              });
            }
          }}
        >
          Guardar
        </Button>
        <Button variant="outlined" onClick={() => setModalOpen(false)}>
          Cancelar
        </Button>
      </Box>
    </Box>
  </Fade>
</Modal>

      {/* ClienteCard */}
      <ClienteCard
        open={openCard}
        onClose={() => setOpenCard(false)}
        cliente={
          selectedCliente
            ? {
                idCliente: selectedCliente.idCliente,
                nombre: selectedCliente.nombreCompleto.split(" ")[0],
                apellido: selectedCliente.nombreCompleto.split(" ")[1] ?? "",
              }
            : null
        }
      />

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <MuiAlert
          elevation={6}
          variant="filled"
          severity={snackbar.severity}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          {snackbar.message}
        </MuiAlert>
      </Snackbar>
    </Box>
  );
};

export default Clientes;
