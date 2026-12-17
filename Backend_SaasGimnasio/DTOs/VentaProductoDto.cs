namespace Backend_SaasGimnasio.DTOs
{
    public class VentaProductoDTO
    {
        public int IdFactura { get; set; }
        public string NumeroFactura { get; set; } = string.Empty;
        public string Cliente { get; set; } = string.Empty;
        public string Producto { get; set; } = string.Empty;
        public int Cantidad { get; set; }
        public decimal PrecioUnitario { get; set; }
        public decimal SubTotal { get; set; }
        public decimal TotalFactura { get; set; }
        public DateTime Fecha { get; set; }
    }
}
