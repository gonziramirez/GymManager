using Backend_SaasGimnasio.DTOs;
using Backend_SaasGimnasio.Models;
using Backend_SaasGimnasio.Services.Implementations.Clientes;
using Backend_SaasGimnasio.Services.Interfaces.Clientes;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity.Data;
using Microsoft.AspNetCore.Mvc;

namespace Backend_SaasGimnasio.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ClienteController : ControllerBase
    {
        private IClienteService _service;
        public ClienteController(IClienteService service)
        {
            _service = service;
        }

        public class LoginRequest
        {
            public string Dni {  get; set; }
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var clientes = await _service.ObtenerTodosAsync();
            return Ok(clientes);
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Dni))
            {
                return BadRequest("Debe ingresar un DNI.");
            }

            var mensaje = await _service.LoginAsinc(request.Dni);
            return Ok(mensaje);
        }

        [HttpGet("Impagos")]
        public async Task<IActionResult> GetClientesImpagos()
        {
            var clientes = await _service.ObtenerClientesImpagosAsync();
            return Ok(clientes);
        }

        [HttpPost]
        public async Task<ActionResult<Cliente>> CrearCliente([FromBody] ClienteNuevoDTO dto)
        {
            if (dto == null)
                return BadRequest("Datos inválidos.");

            var cliente = await _service.CrearClienteAsync(dto);
            return CreatedAtAction(nameof(CrearCliente), new { id = cliente.IdCliente }, cliente);
        }

        [HttpGet("Resumen")]
        public async Task<IActionResult> GetResumenAsistencia([FromQuery] int idCliente, [FromQuery] int mes, [FromQuery] int year)
        {
            var resumen = await _service.ObtenerResumenAsistenciaAsync(idCliente, mes, year);
            if (resumen == null)
                return NotFound(new { mensaje = "No se encontraron asistencias para el cliente indicado." });

            return Ok(resumen);
        }

        [HttpGet("AsistenciaPorAño")]
        public async Task<IActionResult> GetAsistenciaById([FromQuery] int id, [FromQuery] int year)
        {
            var asistencias = await _service.GetAsistenciaById(id, year);

            if (!asistencias.Any())
                return NotFound($"No se encontraron asistencias para el cliente {id} en el año {year}.");

            return Ok(asistencias);
        }

        [HttpGet("AsistenciasMensuales/{id:int}/{year:int}")]
        public async Task<ActionResult<IEnumerable<AsistenciaMensualDTO>>> GetAsistenciaMensualPorCliente(int id, int year)
        {
            // Validaciones simples
            if (id <= 0) return BadRequest("Id de cliente inválido.");
            if (year < 1900 || year > DateTime.Now.Year) return BadRequest("Año inválido.");

            var resultado = await _service.GetAsistenciaMensualPorClienteAsync(id, year);

            return Ok(resultado);
        }

        [HttpGet("AsistenciasPorMes/{id:int}/{year:int}/{month:int}")]
        public async Task<ActionResult<IEnumerable<AsistenciaCliente>>> GetAsistenciasPorMes(int id, int year, int month)
        {
            if (id <= 0)
                return BadRequest("El ID del cliente debe ser mayor a 0.");
            if (year < 1900 || year > DateTime.Now.Year)
                return BadRequest("Año inválido.");
            if (month < 1 || month > 12)
                return BadRequest("Mes inválido.");

            var asistencias = await _service.GetAsistenciasByMesAsync(id, year, month);

            // Si no hay asistencias, devolvemos un array vacío (200 OK)
            return Ok(asistencias);
        }

        [HttpGet("year/{year}")]
        public async Task<IActionResult> GetByYear(int year)
        {
            var asistencias = await _service.GetByYearAsync(year);
            return Ok(asistencias);
        }

        [HttpGet("last-3-months")]
        public async Task<IActionResult> GetLast3Months()
        {
            var asistencias = await _service.GetLast3MonthsAsync();
            return Ok(asistencias);
        }

        [HttpGet("{id}/pagos")]
        public async Task<IActionResult> GetPagosByClienteId(int id)
        {
            var pagos = await _service.GetPagosByClienteIdAsync(id);

            if (pagos == null || !pagos.Any())
                return NotFound(new { message = "El cliente no tiene pagos registrados." });

            return Ok(pagos);
        }

        [HttpPost("agregar")]
        public async Task<IActionResult> Agregar([FromBody] ClienteServicioDTO dto)
        {
            if (dto.IdCliente <= 0 || dto.IdServicio <= 0)
                return BadRequest("IdCliente y IdServicio deben ser mayores a 0");

            await _service.AgregarDetalleAsync(dto.IdCliente, dto.IdServicio);

            return Ok(new { mensaje = "Detalle agregado correctamente" });
        }


    }
}
