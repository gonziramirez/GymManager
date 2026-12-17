using Back_Prog_Gym.DTOs;
using Back_Prog_Gym.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Back_Prog_Gym.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductoController : ControllerBase
    {
        private IProductoService _service;
        public ProductoController(IProductoService service)
        {
            _service = service;
        }

        [Authorize]
        [HttpGet]
        public async Task<IActionResult> Get()
        {
            var productos = await _service.GetAllAsync();
            return Ok(productos);
        }

        [HttpPost]
        public async Task<IActionResult> Post(ProductoCreateDto dto)
        {
            var creado = await _service.AddAsync(dto);
            return Ok(creado);
        }
    }
}
