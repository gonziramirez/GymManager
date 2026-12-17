using Backend_SaasGimnasio.DTOs;
using Backend_SaasGimnasio.Models;

namespace Backend_SaasGimnasio.Services.Interfaces.Productos
{
    public interface IProductoService
    {
        Task<IEnumerable<VentaProductoDTO>> ObtenerVentasPorRangoFechasAsync(DateTime fechaDesde, DateTime fechaHasta);
        Task<IEnumerable<ProductoMasVendidoDTO>> ObtenerTop10ProductosMasVendidosUltimoMesAsync();
        Task<IEnumerable<Producto>> ObtenerTodos();
        Task<IEnumerable<ProductoStockDTO>> GetProductosConStockAsync();
        Task<bool> ActualizarStockAsync(int idProducto, int nuevoStock);
        Task<int> ObtenerStockActualAsync(int idProducto);
        Task<decimal> ObtenerTotalVentasPorMesAsync(int idProducto, int anio, int mes);
        Task<Dictionary<int, int>> ObtenerUnidadesVendidasPorDiaAsync(int idProducto, int anio, int mes);
        Task<List<ProductosVendidosDTO>> ObtenerProductosVendidosAsync(int mes, int anio);
    }
}
