using Backend_SaasGimnasio.Repository.Interfaces.Clientes;
using Backend_SaasGimnasio.Services.Interfaces.Clientes;
using Backend_SaasGimnasio.DTOs;
using System.Threading.Tasks;
using Backend_SaasGimnasio.Models;
using Backend_SaasGimnasio.Repository.Implementations.Clientes;

namespace Backend_SaasGimnasio.Services.Implementations.Clientes
{
    public class ClienteService : IClienteService
    {
        private IClienteRepository _repo;
        public ClienteService(IClienteRepository repo)
        {
            _repo = repo;
        }

        public async Task<Cliente> CrearClienteAsync(ClienteNuevoDTO dto)
        {
            var cliente = new Cliente
            {
                Dni = dto.Dni,
                Nombre = dto.Nombre,
                Apellido = dto.Apellido,
                Telefono = dto.Telefono,
                Email = dto.Email,
                DirCalle = dto.DirCalle,
                DirNumero = dto.DirNumero,
                IdTipoSangre = dto.IdTipoSangre
            };

            return await _repo.AddAsync(cliente);
        }

        public async Task<IEnumerable<AsistenciaCliente>> GetAsistenciaById(int id, int year)
        {
            return await _repo.GetAsistenciaById(id, year);
        }

        public async Task<IEnumerable<AsistenciaMensualDTO>> GetAsistenciaMensualPorClienteAsync(int id, int year)
        {
            // Reutilizamos el método GetAsistenciaById
            var asistencias = await GetAsistenciaById(id, year);

            // Agrupamos por mes de forma LINQ, considerando Fecha nullable
            var agrupado = asistencias
                .Where(a => a.Fecha.HasValue)
                .GroupBy(a => a.Fecha!.Value.Month)
                .ToDictionary(g => g.Key, g => g.Count());

            var resultado = Enumerable.Range(1, 12)
                .Select(m => new AsistenciaMensualDTO
                {
                    Mes = m,
                    Cantidad = agrupado.ContainsKey(m) ? agrupado[m] : 0
                })
                .ToList();

            // Además: si year es el año actual, y el mes aún no ocurrió, igual devolvemos 0 (ya lo hace)
            return resultado;
        }

        public async Task<string> LoginAsinc(string dni)
        {
            var cliente = await _repo.GetByDniAsync(dni);

            if (cliente == null)
            {
                return "Usuario no encontrado.";
            }

            return $"Bienvenido, {cliente.Nombre} {cliente.Apellido}";
        }

        public async Task<IEnumerable<ClienteImpagoDTO>> ObtenerClientesImpagosAsync()
        {
            return await _repo.ObtenerClientesImpagosAsync();
        }

        public async Task<ResumenAsistenciaClienteDTO?> ObtenerResumenAsistenciaAsync(int idCliente, int mes, int year)
        {
            return await _repo.GetResumenAsistenciaAsync(idCliente, mes, year);
        }

        public async Task<IEnumerable<ClienteDTO>> ObtenerTodosAsync()
        {
            var clientes = await _repo.ObtenerTodosAsync();

            return clientes.Select(c => new ClienteDTO
            {
                IdCliente = c.IdCliente,
                NombreCompleto = $"{c.Nombre} {c.Apellido}",
                Dni = c.Dni,
                Telefono = c.Telefono,
                Email = c.Email,
                TipoSangre = c.IdTipoSangreNavigation?.Descripcion
            });
        }

        public async Task<IEnumerable<AsistenciaCliente>> GetAsistenciasByMesAsync(int id, int year, int month)
        {
            return await _repo.GetAsistenciasByMesAsync(id, year, month);
        }

        public async Task<IEnumerable<AsistenciaCliente>> GetByYearAsync(int year)
        {
            return await _repo.GetByYearAsync(year);
        }

        public async Task<IEnumerable<AsistenciaCliente>> GetLast3MonthsAsync()
        {
            return await _repo.GetLast3MonthsAsync();
        }

        public async Task<List<PagoClienteDTO>> GetPagosByClienteIdAsync(int idCliente)
        {
            return await _repo.GetPagosByClienteIdAsync(idCliente);
        }

        public async Task AgregarDetalleAsync(int idCliente, int idServicio)
        {
            await _repo.AgregarDetalleAsync(idCliente, idServicio);
        }

        public async Task<List<ClienteServicio2DTO>> ObtenerClientesConServiciosAsync()
        {
            return await _repo.ObtenerClientesConServiciosAsync();
        }

    }
}
