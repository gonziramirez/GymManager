using Backend_SaasGimnasio.DTOs;
using Backend_SaasGimnasio.Services.Interfaces.Servicios;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Backend_SaasGimnasio.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ServicioController : ControllerBase
    {
        private readonly IServicioService _service;

        public ServicioController(IServicioService service)
        {
            _service = service;
        }

        [HttpGet("lista")]
        public async Task<ActionResult<IEnumerable<ServicioDTO>>> GetServicios()
        {
            var servicios = await _service.GetAllAsync();
            return Ok(servicios);
        }

        [HttpGet("cantidad-inscriptos")]
        public async Task<IActionResult> GetCantidadInscriptosPorServicio()
        {
            var result = await _service.GetCantidadInscriptosPorServicioAsync();
            return Ok(result);
        }
    }
}
