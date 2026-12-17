using Backend_SaasGimnasio.Services.Interfaces.Sistema;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Backend_SaasGimnasio.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SistemaController : ControllerBase
    {
        private ISistemaService _service;
        public SistemaController(ISistemaService service)
        {
            _service = service;
        }

        [HttpGet("TipoSangre")]
        public async Task<IActionResult> TipoSangreLista()
        {
            var sangre = await _service.TiposSangreLista();
            return Ok(sangre);
        }
    }
}
