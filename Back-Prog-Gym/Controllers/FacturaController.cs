using Back_Prog_Gym.DTOs;
using Back_Prog_Gym.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Back_Prog_Gym.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class FacturaController : ControllerBase
    {
        private IFacturaService _service;
        public FacturaController(IFacturaService service)
        {
            _service = service;
        }

        [HttpPost]
        public async Task<IActionResult> Post(FacturaCreateDto dto)
        {
            try
            {
                return Ok(await _service.AddAsync(dto));
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpPost("crear-detalles")]
        public async Task<IActionResult> CrearDetalles([FromBody] DetallesFacturaBatchCreateDto dto)
        {
            try
            {
                await _service.AgregarDetallesAsync(dto);
                return Ok(new { message = "Detalles agregados correctamente." });
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = ex.Message });
            }
        }

        [Authorize]
        [HttpGet("con-detalles")]
        public async Task<IActionResult> ObtenerFacturasConDetalles()
        {
            var facturas = await _service.ObtenerFacturasConDetallesAsync();
            return Ok(facturas);
        }

        [HttpGet("obtenerFacturaCompleta/{idFactura}")]
        public async Task<IActionResult> ObtenerFacturaCompleta(int idFactura)
        {
            var dto = await _service.ObtenerFacturaCompleta(idFactura);

            if (dto == null)
                return NotFound(new { mensaje = "No se encontró la factura o no contiene datos válidos." });

            return Ok(dto);
        }


    }
}
