using Backend_SaasGimnasio.DTOs;
using Backend_SaasGimnasio.Models;
using Backend_SaasGimnasio.Repository.Interfaces.Servicios;
using Microsoft.EntityFrameworkCore;

namespace Backend_SaasGimnasio.Repository.Implementations.Servicios
{
    public class ServicioRepository : IServicioRepository
    {
        private readonly ContextoDb _context;

        public ServicioRepository(ContextoDb context)
        {
            _context = context;
        }

        public async Task<IEnumerable<ServicioDTO>> GetAllAsync()
        {
            return await _context.Servicios
                                 .Select(s => new ServicioDTO
                                 {
                                     IdServicio = s.IdServicio,
                                     Descripcion = s.Descripcion,
                                     Precio = s.Precio
                                 })
                                 .ToListAsync();
        }

        public async Task<IEnumerable<ServicioInscriptosDTO>> GetCantidadInscriptosPorServicioAsync()
        {
            var query = await _context.Servicios
                .Select(s => new ServicioInscriptosDTO
                {
                    IdServicio = s.IdServicio,
                    Descripcion = s.Descripcion,
                    CantidadInscriptos = s.DetallesClienteservicios.Count()
                })
                .OrderByDescending(x => x.CantidadInscriptos)
                .ToListAsync();

            return query;
        }
    }
}
