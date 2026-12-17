using Backend_SaasGimnasio.DTOs;
using Backend_SaasGimnasio.Models;
using Backend_SaasGimnasio.Repository.Interfaces.Productos;
using Microsoft.EntityFrameworkCore;

namespace Backend_SaasGimnasio.Repository.Implementations.Productos
{
    public class ProductoRepository : IProductoRepository
    {
        private readonly ContextoDb _context;

        public ProductoRepository(ContextoDb context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Producto>> GetAllASync()
        {
            return await _context.Productos.ToListAsync();
        }

        public async Task<IEnumerable<Producto>> GetProductosConStockAsync()
        {
            return await _context.Productos
                .Where(p => p.Estado == true &&
                            p.Stocks.Any(s => s.Cantidad > 0))
                .Include(p => p.Stocks)
                .ToListAsync();
        }

        public async Task<IEnumerable<ProductoMasVendidoDTO>> ObtenerTop10ProductosMasVendidosUltimoMesAsync()
        {
            return await _context.TopProductosMasVendidos
                .FromSqlRaw("SELECT * FROM dbo.fn_Top10_ProductosMasVendidosUltimoMes()")
                .ToListAsync();
        }

        public async Task<IEnumerable<VentaProductoDTO>> ObtenerVentasPorRangoFechasAsync(DateTime fechaDesde, DateTime fechaHasta)
        {
            var fechaDesdeParam = new Microsoft.Data.SqlClient.SqlParameter("@FechaDesde", fechaDesde);
            var fechaHastaParam = new Microsoft.Data.SqlClient.SqlParameter("@FechaHasta", fechaHasta);

            // Ejecutamos el stored procedure
            var resultados = await _context.Set<VentaProductoDTO>()
                .FromSqlRaw("EXEC sp_VentasProductos_RangoFechas @FechaDesde, @FechaHasta", fechaDesdeParam, fechaHastaParam)
                .ToListAsync();

            return resultados;
        }

        public async Task<bool> ActualizarStockAsync(int idProducto, int nuevoStock)
        {
            var stock = await _context.Stocks
                .FirstOrDefaultAsync(s => s.IdProducto == idProducto);

            if (stock == null)
                return false; // no existe registro de stock

            stock.Cantidad = nuevoStock;
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<int> GetStockActualAsync(int idProducto)
        {
            var stockTotal = await _context.Stocks
                .Where(s => s.IdProducto == idProducto)
                .SumAsync(s => (int?)s.Cantidad ?? 0); // si no hay registros, devuelve 0

            return stockTotal;
        }

        public async Task<decimal> GetTotalVentasPorMesAsync(int idProducto, int anio, int mes)
        {
            var total = await (from df in _context.DetallesFacturas
                               join f in _context.Facturas on df.IdFactura equals f.IdFactura
                               where df.IdProducto == idProducto
                                     && f.Fecha.HasValue
                                     && f.Fecha.Value.Year == anio
                                     && f.Fecha.Value.Month == mes
                               select (df.Cantidad ?? 0) * (df.PrecioUnitario ?? 0))
                              .SumAsync();

            return total;
        }

        public async Task<Dictionary<int, int>> GetUnidadesVendidasPorDiaAsync(int idProducto, int anio, int mes)
        {
            // Obtenemos las ventas reales (solo los días con ventas)
            var ventasPorDia = await (from df in _context.DetallesFacturas
                                      join f in _context.Facturas on df.IdFactura equals f.IdFactura
                                      where df.IdProducto == idProducto
                                            && f.Fecha.HasValue
                                            && f.Fecha.Value.Year == anio
                                            && f.Fecha.Value.Month == mes
                                      group df by f.Fecha.Value.Day into g
                                      select new
                                      {
                                          Dia = g.Key,
                                          Cantidad = g.Sum(x => x.Cantidad ?? 0)
                                      })
                                      .ToListAsync();

            // Diccionario { Día: Cantidad }
            var resultado = new Dictionary<int, int>();
            int diasDelMes = DateTime.DaysInMonth(anio, mes);

            for (int dia = 1; dia <= diasDelMes; dia++)
            {
                var venta = ventasPorDia.FirstOrDefault(v => v.Dia == dia);
                resultado[dia] = venta?.Cantidad ?? 0;
            }

            return resultado;
        }

        public async Task<List<ProductosVendidosDTO>> GetProductosVendidosAsync(int mes, int anio)
        {
            return await _context.DetallesFacturas
                .Include(d => d.IdProductoNavigation)
                .Include(d => d.IdFacturaNavigation)
                .Where(d => d.IdFacturaNavigation != null &&
                            d.IdFacturaNavigation.Fecha.HasValue &&
                            d.IdFacturaNavigation.Fecha.Value.Month == mes &&
                            d.IdFacturaNavigation.Fecha.Value.Year == anio)
                .GroupBy(d => new { d.IdProducto, d.IdProductoNavigation!.Descripcion })
                .Select(g => new ProductosVendidosDTO
                {
                    IdProducto = g.Key.IdProducto!.Value, // <-- conversion de int? a int
                    Descripcion = g.Key.Descripcion,
                    CantidadVendida = g.Sum(x => x.Cantidad ?? 0) // <-- evita el error de int? -> int
                })
                .OrderByDescending(x => x.CantidadVendida)
                .ToListAsync();
        }
    }
}
