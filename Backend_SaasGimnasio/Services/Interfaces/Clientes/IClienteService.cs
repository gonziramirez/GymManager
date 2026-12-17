using Backend_SaasGimnasio.DTOs;
using Backend_SaasGimnasio.Models;
using System.Threading.Tasks;

namespace Backend_SaasGimnasio.Services.Interfaces.Clientes
{
    public interface IClienteService
    {
        Task<string> LoginAsinc(string dni);
        Task<IEnumerable<ClienteDTO>> ObtenerTodosAsync();
        public Task<IEnumerable<ClienteImpagoDTO>> ObtenerClientesImpagosAsync();
        Task<Cliente> CrearClienteAsync(ClienteNuevoDTO dto);
        public Task<ResumenAsistenciaClienteDTO?> ObtenerResumenAsistenciaAsync(int idCliente, int mes, int year);
        Task<IEnumerable<AsistenciaCliente>> GetAsistenciaById(int id, int year);
        Task<IEnumerable<AsistenciaMensualDTO>> GetAsistenciaMensualPorClienteAsync(int id, int year);
        public Task<IEnumerable<AsistenciaCliente>> GetAsistenciasByMesAsync(int id, int year, int month);
        Task<IEnumerable<AsistenciaCliente>> GetByYearAsync(int year);
        Task<IEnumerable<AsistenciaCliente>> GetLast3MonthsAsync();
        Task<List<PagoClienteDTO>> GetPagosByClienteIdAsync(int idCliente);
        Task AgregarDetalleAsync(int idCliente, int idServicio);

    }
}
