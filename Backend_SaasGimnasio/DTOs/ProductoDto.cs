namespace Backend_SaasGimnasio.DTOs
{
    public class ProductoStockDTO
    {
        public int IdProducto { get; set; }
        public string Descripcion { get; set; } = string.Empty;
        public decimal Precio { get; set; }
        public int StockTotal { get; set; }
    }
}
