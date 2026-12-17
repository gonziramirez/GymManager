using Backend_SaasGimnasio.DTOs;
using Backend_SaasGimnasio.Repository.Interfaces.Empleados;
using Backend_SaasGimnasio.Services.Interfaces.Empleados;

namespace Backend_SaasGimnasio.Services.Implementations.Empleados
{
    public class EmpleadoService : IEmpleadoService
    {
        private readonly IEmpleadoRepository _repo;
        public EmpleadoService(IEmpleadoRepository repo)
        {
            _repo = repo;
        }

        public async Task<IEnumerable<EmpleadoDTO>> GetAllAsync()
        {
            return await _repo.GetAllAsync();
        }

        public async Task<List<SueldoEmpleadoDTO>> ObtenerSueldosAsync(int idEmpleado)
        {
            return await _repo.GetSueldosByEmpleadoIdAsync(idEmpleado);
        }

    }
}
