// src/components/Servicios/ServicioCard.tsx
import React from "react";
import { Paper, Typography, Box } from "@mui/material";
import SportsSoccerIcon from '@mui/icons-material/SportsSoccer';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import PoolIcon from '@mui/icons-material/Pool';
import SelfImprovementIcon from '@mui/icons-material/SelfImprovement';

interface ServicioCardProps {
  nombre: string;
  onClick?: () => void;
}

const ServicioCard: React.FC<ServicioCardProps> = ({ nombre, onClick }) => {
  const iconMap: Record<string, React.ReactNode> = {
    'Fútbol': <SportsSoccerIcon sx={{ fontSize: 80, color: '#1976d2' }} />,
    'Musculación': <FitnessCenterIcon sx={{ fontSize: 80, color: '#1976d2' }} />,
    'Natación': <PoolIcon sx={{ fontSize: 80, color: '#1976d2' }} />,
    'Yoga': <SelfImprovementIcon sx={{ fontSize: 80, color: '#1976d2' }} />,
    // Agrega más servicios si es necesario
  };

  const icon = iconMap[nombre] || <FitnessCenterIcon sx={{ fontSize: 80, color: '#1976d2' }} />;

  return (
    <Paper
      elevation={4}
      onClick={onClick}
      sx={{
        p: 2,
        borderRadius: 3,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        transition: "transform 0.3s, box-shadow 0.3s",
        cursor: "pointer",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: "0 10px 20px rgba(0,0,0,0.3)",
        },
      }}
    >
      <Box sx={{ mb: 1 }}>{icon}</Box>
      <Typography variant="h6" fontWeight="bold">{nombre}</Typography>
    </Paper>
  );
};

export default ServicioCard;
