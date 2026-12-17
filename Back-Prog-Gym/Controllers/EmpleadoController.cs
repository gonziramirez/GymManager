using Back_Prog_Gym.DTOs;
using Back_Prog_Gym.Services;
using Back_Prog_Gym.Services.Interfaces;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Back_Prog_Gym.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EmpleadoController : ControllerBase
    {
        private IEmpleadoService _service;
        private readonly JwtService _jwtService;
        public EmpleadoController(IEmpleadoService service, JwtService jwtService)
        {
            _service = service;
            _jwtService = jwtService;
        }

        [HttpPost("loginEmpleado")]
        public async Task<IActionResult> LoginEmpleado([FromBody] EmpleadoLoginDTO dto)
        {
            var empleado = await _service.LoginEmpleadoAsync(dto.Dni, dto.Password);

            if (empleado == null)
                return Unauthorized(new { mensaje = "DNI o contraseña incorrecta" });

            // Generar token JWT
            var token = _jwtService.GenerateToken(empleado);

            return Ok(new
            {
                mensaje = "Login exitoso",
                IdEmpleado = empleado.IdEmpleado,
                token
            });
        }

        [HttpPost("agregar")]
        public async Task<IActionResult> AgregarEmpleado([FromBody] EmpleadoCreateDTO dto)
        {
            try
            {
                var empleado = await _service.CrearEmpleadoAsync(dto);
                return Ok(new
                {
                    mensaje = "Empleado creado exitosamente",
                    IdEmpleado = empleado.IdEmpleado,
                    Nombre = empleado.Nombre,
                    Apellido = empleado.Apellido
                });
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { mensaje = ex.Message });
            }
        }

    }
}
