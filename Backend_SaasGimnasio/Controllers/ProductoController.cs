using Backend_SaasGimnasio.DTOs;
using Backend_SaasGimnasio.Services.Implementations.Productos;
using Backend_SaasGimnasio.Services.Interfaces.Productos;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Backend_SaasGimnasio.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductoController : ControllerBase
    {
        private readonly IProductoService _productoService;

        public ProductoController(IProductoService productoService)
        {
            _productoService = productoService;
        }

        // GET: api/Producto/VentasPorRango?fechaDesde=2025-11-01&fechaHasta=2025-11-05
        [HttpGet("VentasPorRango")]
        public async Task<ActionResult<IEnumerable<VentaProductoDTO>>> GetVentasPorRango(
            [FromQuery] DateTime fechaDesde,
            [FromQuery] DateTime fechaHasta)
        {
            if (fechaHasta < fechaDesde)
                return BadRequest("La fecha hasta no puede ser menor a la fecha desde.");

            var ventas = await _productoService.ObtenerVentasPorRangoFechasAsync(fechaDesde, fechaHasta);

            if (!ventas.Any())
                return NotFound("No se encontraron ventas en el rango de fechas indicado.");

            return Ok(ventas);
        }

        [HttpGet("Top10MasVendidos")]
        public async Task<ActionResult<IEnumerable<ProductoMasVendidoDTO>>> GetTop10MasVendidos()
        {
            var productos = await _productoService.ObtenerTop10ProductosMasVendidosUltimoMesAsync();

            if (!productos.Any())
                return NotFound("No se encontraron ventas en el último mes.");

            return Ok(productos);
        }

        [HttpGet("Todo")]
        public async Task<IActionResult> GetAll()
        {
            var productos = await _productoService.ObtenerTodos();

            return Ok(productos);
        }

        [HttpGet("ConStock")]
        public async Task<IActionResult> GetProductosValidos()
        {
            var productos = await _productoService.GetProductosConStockAsync();
            return Ok(productos);
        }

        [HttpPut("ActualizarStock")]
        public async Task<IActionResult> ActualizarStock([FromBody] StockUpdateDTO dto)
        {
            if (dto.IdProducto <= 0)
                return BadRequest("El ID de producto debe ser mayor que 0.");
            if (dto.StockActual < 0)
                return BadRequest("El stock no puede ser negativo.");

            bool actualizado = await _productoService.ActualizarStockAsync(dto.IdProducto, dto.StockActual);

            if (!actualizado)
                return NotFound($"No se encontró stock para el producto ID {dto.IdProducto}.");

            return Ok(new
            {
                mensaje = "Stock actualizado correctamente.",
                idProducto = dto.IdProducto,
                stockActual = dto.StockActual
            });
        }

        [HttpGet("stock/{id}")]
        public async Task<ActionResult<int>> GetStockActual(int id)
        {
            var stock = await _productoService.ObtenerStockActualAsync(id);

            if (stock == 0)
                return Ok(0); // puede devolver 0 si no hay stock

            return Ok(stock);
        }

        [HttpGet("ventas/{idProducto}/{anio:int}/{mes:int}")]
        public async Task<ActionResult<decimal>> GetTotalVentasPorMes(int idProducto, int anio, int mes)
        {
            if (mes < 1 || mes > 12)
                return BadRequest("El mes debe estar entre 1 y 12.");

            var total = await _productoService.ObtenerTotalVentasPorMesAsync(idProducto, anio, mes);

            return Ok(total);
        }

        [HttpGet("ventas-por-dia/{idProducto}/{anio:int}/{mes:int}")]
        public async Task<ActionResult<Dictionary<int, int>>> GetUnidadesVendidasPorDia(int idProducto, int anio, int mes)
        {
            if (mes < 1 || mes > 12)
                return BadRequest("El mes debe estar entre 1 y 12.");

            var resultado = await _productoService.ObtenerUnidadesVendidasPorDiaAsync(idProducto, anio, mes);
            return Ok(resultado);
        }

        [HttpGet("vendidos")]
        public async Task<IActionResult> GetProductosVendidos(int mes, int anio)
        {
            var productos = await _productoService.ObtenerProductosVendidosAsync(mes, anio);

            if (productos == null || !productos.Any())
                return NotFound(new { message = "No se encontraron productos vendidos para ese periodo." });

            return Ok(productos);
        }

    }
}