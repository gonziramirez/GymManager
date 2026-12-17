import React from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Button,
} from "@mui/material";
import { People, FitnessCenter, ShoppingCart, Work, ExitToApp } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const Sidebar: React.FC = () => {
  const navigate = useNavigate();

  // ✅ Agregamos "Servicios" con icono representativo y path correcto
  const menuItems = [
    { text: "Clientes", icon: <People />, path: "/clientes" },
    { text: "Servicios", icon: <FitnessCenter />, path: "/servicios" },
    { text: "Productos", icon: <ShoppingCart />, path: "/productos" },
    { text: "Empleados", icon: <Work />, path: "/empleados" },
  ];

  return (
    <Drawer
      variant="permanent"
      anchor="right"
      sx={{
        width: 240,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: 240,
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          bgcolor: "#1976d2",
          color: "white",
        },
      }}
    >
      {/* Logo / Nombre */}
      <Box>
        <Box sx={{ p: 2, textAlign: "center", borderBottom: "1px solid rgba(255,255,255,0.3)" }}>
          <Typography variant="h6">🏋️‍♂️ GymManager</Typography>
        </Box>

        {/* Menú */}
        <List>
          {menuItems.map((item) => (
            <ListItemButton key={item.text} onClick={() => navigate(item.path)}>
              <ListItemIcon sx={{ color: "white" }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} sx={{ color: "white" }} />
            </ListItemButton>
          ))}
        </List>
      </Box>

      {/* Botón de cierre / logout */}
      <Box sx={{ p: 2, borderTop: "1px solid rgba(255,255,255,0.3)" }}>
        <Button
          variant="outlined"
          color="inherit"
          startIcon={<ExitToApp />}
          fullWidth
          onClick={() => (window.location.href = "https://google.com")}
        >
          Cerrar
        </Button>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
