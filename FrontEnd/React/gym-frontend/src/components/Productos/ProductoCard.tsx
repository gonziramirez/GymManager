import React, { useState } from "react";
import { Card, CardMedia, CardContent, Typography, Box } from "@mui/material";
import ProductoDetalle from "./ProductoDetalle";

interface ProductoCardProps {
  producto: ProductoDTO;
}

interface ProductoDTO {
  idProducto: number;
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
}

const ProductoCard: React.FC<ProductoCardProps> = ({ producto }) => {
  const [openDetalle, setOpenDetalle] = useState(false);

  const imageSrc = `${process.env.PUBLIC_URL}/Productos/imagenes/${producto.idProducto}.jpg`;

  return (
    <>
      <Card
        sx={{
          width: 250,
          m: 1,
          cursor: "pointer",
          transition: "transform 0.2s ease",
          "&:hover": { transform: "scale(1.03)" },
        }}
        onClick={() => setOpenDetalle(true)}
      >
        <CardMedia
          component="img"
          height="140"
          sx={{ objectFit: "contain", bgcolor: "#fff" }}
          src={imageSrc}
          alt={producto.nombre}
          onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => {
            e.currentTarget.src = `${process.env.PUBLIC_URL}/Productos/imagenes/placeholder.jpg`;
          }}
        />
        <CardContent>
          <Typography variant="h6" fontWeight="bold">
            {producto.nombre}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 1 }}
            noWrap
          >
            {producto.descripcion}
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography variant="body1" fontWeight="bold">
              ${producto.precio.toFixed(2)}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Stock: {producto.stock}
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Modal de detalle del producto */}
      <ProductoDetalle
        open={openDetalle}
        onClose={() => setOpenDetalle(false)}
        producto={producto}
      />
    </>
  );
};

export default ProductoCard;
