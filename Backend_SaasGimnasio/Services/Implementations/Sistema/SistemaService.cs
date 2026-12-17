using Backend_SaasGimnasio.Models;
using Backend_SaasGimnasio.Repository.Interfaces.Sistema;
using Backend_SaasGimnasio.Services.Interfaces.Sistema;

namespace Backend_SaasGimnasio.Services.Implementations.Sistema
{
    public class SistemaService : ISistemaService
    {
        private ISistemaRepository _repo;
        public SistemaService(ISistemaRepository repo)
        {
            _repo = repo;
        }

        public async Task<IEnumerable<TipoSangre>> TiposSangreLista()
        {
            return await _repo.TipoSangreGetAll();
        }
    }
}
