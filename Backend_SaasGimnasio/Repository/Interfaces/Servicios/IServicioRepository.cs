using Backend_SaasGimnasio.DTOs;

namespace Backend_SaasGimnasio.Repository.Interfaces.Servicios
{
    public interface IServicioRepository
    {
        Task<IEnumerable<ServicioDTO>> GetAllAsync();
        Task<IEnumerable<ServicioInscriptosDTO>> GetCantidadInscriptosPorServicioAsync();
    }
}
