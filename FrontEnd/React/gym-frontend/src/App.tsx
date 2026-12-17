import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Clientes from "./components/Clientes/Clientes";
import Productos from "./components/Productos/Productos";
import Servicios from "./components/Servicios/Servicios";
import Empleados from "./components/Empleados/Empleados";

import { Modal, Box, Typography, TextField, Button, Grow } from "@mui/material";

const App: React.FC = () => {
  const [password, setPassword] = useState("");
  const [accessGranted, setAccessGranted] = useState(false);
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const correctPassword = "1234"; // Cambia la contraseña aquí

  const handlePasswordSubmit = () => {
    if (password === correctPassword) {
      setAccessGranted(true);
      setShowWelcomeModal(true);

      // Ocultar mensaje de bienvenida después de 2 segundos
      setTimeout(() => {
        setShowWelcomeModal(false);
      }, 2000);
    } else {
      alert("Contraseña incorrecta");
      setPassword("");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "row" }}>
      {/* Modal de contraseña */}
      <Modal open={!accessGranted} aria-labelledby="modal-title" aria-describedby="modal-description">
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 300,
            bgcolor: "background.paper",
            borderRadius: 2,
            boxShadow: 24,
            p: 4,
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <Typography id="modal-title" variant="h6" component="h2">
            Ingresa la contraseña
          </Typography>
          <TextField
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            label="Contraseña"
            variant="outlined"
            autoFocus
          />
          <Button variant="contained" onClick={handlePasswordSubmit}>
            Entrar
          </Button>
        </Box>
      </Modal>

      {/* Modal de bienvenida centrado */}
      <Modal open={showWelcomeModal} closeAfterTransition>
        <Grow in={showWelcomeModal} timeout={{ enter: 500, exit: 800 }}>
          <Box
            sx={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100vw",
              height: "100vh",
              bgcolor: "rgba(0, 0, 0, 0.6)", // Fondo semitransparente
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 1300, // Para asegurarnos que esté encima de todo
            }}
          >
            <Box
              sx={{
                bgcolor: "background.paper",
                borderRadius: 3,
                boxShadow: 30,
                p: 4,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
                minWidth: 300,
              }}
            >
              <Typography variant="h4" component="h2" sx={{ fontWeight: "bold", color: "primary.main" }}>
                Bienvenido al sistema de Gestión
                GymManager
              </Typography>
            </Box>
          </Box>
        </Grow>
      </Modal>

      {/* Contenido de la app */}
      {accessGranted && (
        <>
          <div style={{ flexGrow: 1, padding: "1rem", marginRight: "240px" }}>
            <Routes>
              <Route path="/clientes" element={<Clientes />} />
              <Route path="/productos" element={<Productos />} />
              <Route path="/servicios" element={<Servicios />} />
              <Route path="/empleados" element={<Empleados />} />
              <Route path="*" element={<Clientes />} />
            </Routes>
          </div>
          <Sidebar />
        </>
      )}
    </div>
  );
};

export default App;
