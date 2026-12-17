using Backend_SaasGimnasio.DTOs;
using Backend_SaasGimnasio.Models;
using System.Threading.Tasks;

namespace Backend_SaasGimnasio.Repository.Interfaces.Clientes
{
    public interface IClienteRepository
    {
        Task<Cliente?> GetByDniAsync(string dni);
        Task<IEnumerable<Cliente>> ObtenerTodosAsync();
        public Task<IEnumerable<ClienteImpagoDTO>> ObtenerClientesImpagosAsync();
        Task<Cliente> AddAsync(Cliente cliente);
        public Task<ResumenAsistenciaClienteDTO?> GetResumenAsistenciaAsync(int idCliente, int mes, int year);
        public Task<IEnumerable<AsistenciaCliente>> GetAsistenciaById(int id, int year);
        Task<int[]> GetCantidadAsistenciasPorMes(int id, int year); // opcional si querés repo directo
        public Task<IEnumerable<AsistenciaCliente>> GetAsistenciasByMesAsync(int id, int year, int month);
        Task<IEnumerable<AsistenciaCliente>> GetByYearAsync(int year);
        Task<IEnumerable<AsistenciaCliente>> GetLast3MonthsAsync();
        Task<List<PagoClienteDTO>> GetPagosByClienteIdAsync(int idCliente);
        Task AgregarDetalleAsync(int idCliente, int idServicio);
        Task<List<ClienteServicio2DTO>> ObtenerClientesConServiciosAsync();


    }
}
