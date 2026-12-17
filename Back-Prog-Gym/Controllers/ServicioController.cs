using Back_Prog_Gym.DTOs;
using Back_Prog_Gym.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Back_Prog_Gym.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ServicioController : ControllerBase
    {
        private IServicioService _service;
        public ServicioController(IServicioService service)
        {
            _service = service;
        }

        [Authorize]
        [HttpGet]
        public async Task<IActionResult> Get()
        {
            var servicios = await _service.GetAllAsync();
            return Ok(servicios);
        }

        [HttpPost]
        public async Task<IActionResult> Post(ServicioCreateDto dto)
        {
            try
            {
                var servicio = await _service.AddAsync(dto);
                return Ok(servicio);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        [Authorize]
        [HttpGet("cantidad-inscriptos")]
        public async Task<IActionResult> GetCantidadInscriptosPorServicio()
        {
            var result = await _service.GetCantidadInscriptosPorServicioAsync();
            return Ok(result);
        }

        [HttpGet("TopHoras")]
        public async Task<IActionResult> GetTopHoras([FromQuery] int? diasAtras)
        {
            int dias = diasAtras ?? 1;
            var topHoras = await _service.GetTopHorasAsync(dias);
            return Ok(topHoras);
        }

        [HttpGet("UltimosAsistentes")]
        public async Task<IActionResult> GetUltimosAsistentes()
        {
            var asistentes = await _service.GetAsistentesHoyAsync();
            return Ok(asistentes);
        }
        [HttpGet("sucursales")]
        public async Task<IActionResult> GetSucursales()
        {
            var sucursales = await _service.GetAllSucursalAsync();
            return Ok(sucursales);
        }
    }
}
