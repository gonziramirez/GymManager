using Backend_SaasGimnasio.Models;

namespace Backend_SaasGimnasio.Repository.Interfaces.Sistema
{
    public interface ISistemaRepository
    {
        public Task<IEnumerable<TipoSangre>> TipoSangreGetAll();
    }
}
