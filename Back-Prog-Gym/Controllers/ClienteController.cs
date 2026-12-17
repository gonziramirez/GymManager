using Back_Prog_Gym.DTOs;
using Back_Prog_Gym.Models;
using Back_Prog_Gym.Services;
using Back_Prog_Gym.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Back_Prog_Gym.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ClienteController : ControllerBase
    {
        private readonly IClienteService _service;
        private readonly JwtService _jwtService;

        public ClienteController(IClienteService service, JwtService jwtService)
        {
            _service = service;
            _jwtService = jwtService;
        }

        [Authorize]
        [HttpGet]
        public async Task<IActionResult> GetAll() => Ok(await _service.GetAllAsync());

        [Authorize]
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var item = await _service.GetByIdAsync(id);
            if (item == null) return NotFound();
            return Ok(item);
        }

        [HttpPost]
        public async Task<IActionResult> Post(ClienteCreateDto dto)
        {
            var agregado = await _service.AddAsync(dto);
            return Ok(agregado);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var ok = await _service.DeleteAsync(id);
            if (!ok) return NotFound();
            return Ok();
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(ClienteLoginDTO dto)
        {
            var cliente = await _service.LoginAsync(dto.Dni, dto.Password);

            if (cliente == null)
                return Unauthorized("Email o contraseña incorrecta");

            var token = _jwtService.GenerateToken(cliente);

            return Ok(new
            {
                mensaje = "Login exitoso",
                token
            });
        }
        [HttpPost("loginCliente")]
        public async Task<IActionResult> LoginCliente([FromBody] ClienteLoginDTO dto)
        {
            // 1️⃣ Intentar autenticar al cliente
            var cliente = await _service.LoginAsync(dto.Dni, dto.Password);

            if (cliente == null)
                return Unauthorized(new { mensaje = "DNI o contraseña incorrecta" });

            // 2️⃣ Generar token JWT
            var token = _jwtService.GenerateToken(cliente);

            // 3️⃣ Devolver token y el IdCliente
            return Ok(new
            {
                mensaje = "Login exitoso",
                IdCliente = cliente.IdCliente,
                token
            });
        }

        [HttpPut]
        public async Task<IActionResult> Update([FromBody] ClienteUpdateDto dto)
        {
            try
            {
                var actualizado = await _service.UpdateAsync(dto);
                return Ok(actualizado);
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        [Authorize]
        [HttpGet("servicios/{idCliente}")]
        public async Task<IActionResult> GetServicios(int idCliente)
        {
            var servicios = await _service.GetServiciosByClienteAsync(idCliente);
            if (servicios == null || servicios.Count == 0)
                return NotFound(new { message = "El cliente no tiene servicios asignados." });

            return Ok(servicios);
        }

        [HttpPost("controlAcceso")]
        public async Task<IActionResult> ControlAcceso([FromBody] AccesoClienteDTO dto)
        {
            try
            {
                var cliente = await _service.ControlAccesoAsync(dto.Dni);
                return Ok(new
                {
                    mensaje = "Acceso permitido",
                    NombreCompleto = $"{cliente.Nombre} {cliente.Apellido}"
                });
            }
            catch (ArgumentException ex)
            {
                return NotFound(new { mensaje = ex.Message });
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(new { mensaje = ex.Message });
            }
        }

        [HttpPost("inscribir")]
        public async Task<IActionResult> InscribirCliente([FromBody] InscripcionServicioDTO dto)
        {
            await _service.InscribirClienteAsync(dto.IdCliente, dto.IdServicio);
            return Ok(new { mensaje = "Inscripción y pago registrados correctamente." });
        }
    }
}
