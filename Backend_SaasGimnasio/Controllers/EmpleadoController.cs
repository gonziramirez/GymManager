using Backend_SaasGimnasio.DTOs;
using Backend_SaasGimnasio.Services.Interfaces.Empleados;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Backend_SaasGimnasio.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EmpleadoController : ControllerBase
    {
        private readonly IEmpleadoService _service;
        public EmpleadoController(IEmpleadoService service)
        {
            _service = service;
        }

        [HttpGet("lista")]
        public async Task<IActionResult> GetAll()
        {
            var empleados = await _service.GetAllAsync();
            return Ok(empleados);
        }

        [HttpGet("{id}/sueldos")]
        public async Task<IActionResult> GetSueldosByEmpleadoId(int id)
        {
            var sueldos = await _service.ObtenerSueldosAsync(id);

            if (sueldos == null || !sueldos.Any())
                return NotFound(new { message = "No se encontraron sueldos para este empleado." });

            return Ok(sueldos);
        }
    }
}
