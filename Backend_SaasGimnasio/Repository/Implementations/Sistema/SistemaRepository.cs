using Backend_SaasGimnasio.Models;
using Backend_SaasGimnasio.Repository.Interfaces.Sistema;
using Microsoft.EntityFrameworkCore;

namespace Backend_SaasGimnasio.Repository.Implementations.Sistema
{
    public class SistemaRepository : ISistemaRepository
    {
        private ContextoDb _context;
        public SistemaRepository(ContextoDb context)
        {
            _context = context;
        }

        public async Task<IEnumerable<TipoSangre>> TipoSangreGetAll()
        {
            return await _context.TipoSangres.ToListAsync();
        }
    }
}
