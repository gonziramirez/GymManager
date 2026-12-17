using Backend_SaasGimnasio.DTOs;

namespace Backend_SaasGimnasio.Services.Interfaces.Servicios
{
    public interface IServicioService
    {
        Task<IEnumerable<ServicioDTO>> GetAllAsync();
        Task<IEnumerable<ServicioInscriptosDTO>> GetCantidadInscriptosPorServicioAsync();
    }
}
