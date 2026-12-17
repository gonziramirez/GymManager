using Backend_SaasGimnasio.DTOs;

namespace Backend_SaasGimnasio.Services.Interfaces.Empleados
{
    public interface IEmpleadoService
    {
        Task<IEnumerable<EmpleadoDTO>> GetAllAsync();
        Task<List<SueldoEmpleadoDTO>> ObtenerSueldosAsync(int idEmpleado);

    }
}
