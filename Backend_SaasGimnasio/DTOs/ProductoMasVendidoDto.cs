namespace Backend_SaasGimnasio.DTOs
{
    public class ProductoMasVendidoDTO
    {
        public int IdProducto { get; set; }
        public string Producto { get; set; } = string.Empty;
        public int CantidadVendida { get; set; }
        public decimal TotalVendido { get; set; }
    }
}
