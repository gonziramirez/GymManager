using Backend_SaasGimnasio.DTOs;
using Backend_SaasGimnasio.Models;

namespace Backend_SaasGimnasio.Repository.Interfaces.Productos
{
    public interface IProductoRepository
    {
        Task<IEnumerable<VentaProductoDTO>> ObtenerVentasPorRangoFechasAsync(DateTime fechaDesde, DateTime fechaHasta);
        Task<IEnumerable<ProductoMasVendidoDTO>> ObtenerTop10ProductosMasVendidosUltimoMesAsync();
        Task<IEnumerable<Producto>> GetAllASync();
        Task<IEnumerable<Producto>> GetProductosConStockAsync();
        Task<bool> ActualizarStockAsync(int idProducto, int nuevoStock);
        Task<int> GetStockActualAsync(int idProducto);
        Task<decimal> GetTotalVentasPorMesAsync(int idProducto, int anio, int mes);
        Task<Dictionary<int, int>> GetUnidadesVendidasPorDiaAsync(int idProducto, int anio, int mes);
        Task<List<ProductosVendidosDTO>> GetProductosVendidosAsync(int mes, int anio);


    }
}
