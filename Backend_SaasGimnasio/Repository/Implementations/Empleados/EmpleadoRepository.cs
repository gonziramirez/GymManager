using Backend_SaasGimnasio.DTOs;
using Backend_SaasGimnasio.Models;
using Backend_SaasGimnasio.Repository.Interfaces.Empleados;
using Microsoft.EntityFrameworkCore;

namespace Backend_SaasGimnasio.Repository.Implementations.Empleados
{
    public class EmpleadoRepository : IEmpleadoRepository
    {
        private readonly ContextoDb _context;
        public EmpleadoRepository(ContextoDb context)
        {
            _context = context;
        }

        public async Task<IEnumerable<EmpleadoDTO>> GetAllAsync()
        {
            return await _context.Empleados
                .Include(e => e.IdRolNavigation)
                .Select(e => new EmpleadoDTO
                {
                    IdEmpleado = e.IdEmpleado,
                    Nombre = e.Nombre,
                    Apellido = e.Apellido,
                    Dni = e.Dni,
                    Telefono = e.Telefono,
                    Rol = e.IdRolNavigation.Descripcion
                })
                .ToListAsync();
        }

        public async Task<List<SueldoEmpleadoDTO>> GetSueldosByEmpleadoIdAsync(int idEmpleado)
        {
            return await _context.Sueldos
                .Where(s => s.IdEmpleado == idEmpleado)
                .OrderByDescending(s => s.FechaInicio)
                .Select(s => new SueldoEmpleadoDTO
                {
                    FechaInicio = s.FechaInicio,
                    Monto = s.Monto
                })
                .ToListAsync();
        }

    }
}
