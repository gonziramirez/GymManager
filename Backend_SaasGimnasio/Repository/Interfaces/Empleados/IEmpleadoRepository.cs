using Backend_SaasGimnasio.DTOs;

namespace Backend_SaasGimnasio.Repository.Interfaces.Empleados
{
    public interface IEmpleadoRepository
    {
        Task<IEnumerable<EmpleadoDTO>> GetAllAsync();
        Task<List<SueldoEmpleadoDTO>> GetSueldosByEmpleadoIdAsync(int idEmpleado);
    }
}
