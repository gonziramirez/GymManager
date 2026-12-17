using Backend_SaasGimnasio.Models;

namespace Backend_SaasGimnasio.Services.Interfaces.Sistema
{
    public interface ISistemaService
    {
        public Task<IEnumerable<TipoSangre>> TiposSangreLista();
    }
}
