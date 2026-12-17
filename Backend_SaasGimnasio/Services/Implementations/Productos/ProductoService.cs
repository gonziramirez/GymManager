using Backend_SaasGimnasio.DTOs;
using Backend_SaasGimnasio.Models;
using Backend_SaasGimnasio.Repository.Implementations.Productos;
using Backend_SaasGimnasio.Repository.Interfaces.Productos;
using Backend_SaasGimnasio.Services.Interfaces.Productos;

namespace Backend_SaasGimnasio.Services.Implementations.Productos
{
    public class ProductoService : IProductoService
    {
        private readonly IProductoRepository _repo;

        public ProductoService(IProductoRepository repo)
        {
            _repo = repo;
        }

        public async Task<IEnumerable<ProductoStockDTO>> GetProductosConStockAsync()
        {
            var productos = await _repo.GetProductosConStockAsync();

            return productos.Select(p => new ProductoStockDTO
            {
                IdProducto = p.IdProducto,
                Descripcion = p.Descripcion ?? "",
                Precio = p.Precio ?? 0,
                StockTotal = p.Stocks.Sum(s => s.Cantidad)
            });
        }

        public async Task<IEnumerable<Producto>> ObtenerTodos()
        {
            return await _repo.GetAllASync();
        }

        public async Task<IEnumerable<ProductoMasVendidoDTO>> ObtenerTop10ProductosMasVendidosUltimoMesAsync()
        {
            return await _repo.ObtenerTop10ProductosMasVendidosUltimoMesAsync();
        }

        public async Task<IEnumerable<VentaProductoDTO>> ObtenerVentasPorRangoFechasAsync(DateTime fechaDesde, DateTime fechaHasta)
        {
            return await _repo.ObtenerVentasPorRangoFechasAsync(fechaDesde, fechaHasta);
        }

        public async Task<bool> ActualizarStockAsync(int idProducto, int nuevoStock)
        {
            return await _repo.ActualizarStockAsync(idProducto, nuevoStock);
        }

        public async Task<int> ObtenerStockActualAsync(int idProducto)
        {
            return await _repo.GetStockActualAsync(idProducto);
        }

        public async Task<decimal> ObtenerTotalVentasPorMesAsync(int idProducto, int anio, int mes)
        {
            return await _repo.GetTotalVentasPorMesAsync(idProducto, anio, mes);
        }

        public async Task<Dictionary<int, int>> ObtenerUnidadesVendidasPorDiaAsync(int idProducto, int anio, int mes)
        {
            return await _repo.GetUnidadesVendidasPorDiaAsync(idProducto, anio, mes);
        }

        public async Task<List<ProductosVendidosDTO>> ObtenerProductosVendidosAsync(int mes, int anio)
        {
            return await _repo.GetProductosVendidosAsync(mes, anio);
        }
    }
}