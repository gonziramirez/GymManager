using Backend_SaasGimnasio.DTOs;
using Backend_SaasGimnasio.Repository.Interfaces.Servicios;
using Backend_SaasGimnasio.Services.Interfaces.Servicios;

namespace Backend_SaasGimnasio.Services.Implementations.Servicios
{
    public class ServicioService : IServicioService
    {
        private readonly IServicioRepository _repo;

        public ServicioService(IServicioRepository repo)
        {
            _repo = repo;
        }

        public async Task<IEnumerable<ServicioDTO>> GetAllAsync()
        {
            return await _repo.GetAllAsync();
        }

        public async Task<IEnumerable<ServicioInscriptosDTO>> GetCantidadInscriptosPorServicioAsync()
        {
            return await _repo.GetCantidadInscriptosPorServicioAsync();
        }
    }
}
