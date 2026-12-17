using Backend_SaasGimnasio.DTOs;
using Backend_SaasGimnasio.Models;
using Backend_SaasGimnasio.Repository.Interfaces.Clientes;
using Microsoft.EntityFrameworkCore;
using System.Threading.Tasks;

namespace Backend_SaasGimnasio.Repository.Implementations.Clientes
{
    public class ClienteRepository : IClienteRepository
    {
        private ContextoDb _context;
        public ClienteRepository(ContextoDb context)
        {
            _context = context;
        }

        public async Task<Cliente> AddAsync(Cliente cliente)
        {
            await _context.Clientes.AddAsync(cliente);
            await _context.SaveChangesAsync();
            return cliente;
        }

        public async Task<IEnumerable<AsistenciaCliente>> GetAsistenciaById(int id, int year)
        {
            return await _context.AsistenciaClientes
                            .Where(a => a.IdCliente == id && a.Fecha.HasValue && a.Fecha.Value.Year == year)
                            .OrderBy(a => a.Fecha)
                            .ToListAsync();
        }

        public async Task<Cliente?> GetByDniAsync(string dni)
        {
            var cliente = await _context.Clientes.FirstOrDefaultAsync(c => c.Dni == dni);

            if (cliente != null)
            {
                // Crear registro de asistencia
                var nuevaAsistencia = new AsistenciaCliente
                {
                    IdCliente = cliente.IdCliente,
                    Fecha = DateTime.Now // Fecha y hora actual
                };

                _context.AsistenciaClientes.Add(nuevaAsistencia);

                // Guardar cambios en la base de datos
                await _context.SaveChangesAsync();
            }

            return cliente;
        }

        public async Task<int[]> GetCantidadAsistenciasPorMes(int id, int year)
        {
            var asistencias = await GetAsistenciaById(id, year);

            int[] asistenciasPorMes = new int[12];
            foreach (var a in asistencias)
            {
                if (a.Fecha.HasValue)
                {
                    var mes = a.Fecha.Value.Month;
                    asistenciasPorMes[mes - 1]++;
                }
            }

            return asistenciasPorMes;
        }

        public async Task<ResumenAsistenciaClienteDTO?> GetResumenAsistenciaAsync(int idCliente, int mes, int year)
        {
            var result = await _context
                .Set<ResumenAsistenciaClienteDTO>()
                .FromSqlRaw("SELECT * FROM fn_ResumenAsistenciaCliente({0}, {1}, {2})", idCliente, mes, year)
                .AsNoTracking()
                .FirstOrDefaultAsync();

            return result;
        }

        public async Task<IEnumerable<ClienteImpagoDTO>> ObtenerClientesImpagosAsync()
        {
            DateTime fechaLimite = DateTime.Now.AddDays(-30);

            var clientesImpagos = await _context.PagosClienteMembresia
                .Include(p => p.IdClienteNavigation)
                .Include(p => p.IdServicioNavigation)
                .Where(p => p.IdCliente != null)
                .GroupBy(p => new { p.IdCliente, p.IdServicio })
                .Select(g => new ClienteImpagoDTO
                {
                    IdCliente = g.Key.IdCliente ?? 0,
                    NombreCompleto = g.First().IdClienteNavigation!.Nombre + " " + g.First().IdClienteNavigation!.Apellido,
                    Servicio = g.First().IdServicioNavigation!.Descripcion,
                    UltimoPago = g.Max(x => x.Fecha)
                })
                .Where(x => x.UltimoPago == null || x.UltimoPago < fechaLimite)
                .ToListAsync();

            return clientesImpagos;
        }

        public async Task<IEnumerable<Cliente>> ObtenerTodosAsync()
        {
            return await _context.Clientes
                .Include(c => c.IdTipoSangreNavigation)
                .ToListAsync();
        }

        public async Task<IEnumerable<AsistenciaCliente>> GetAsistenciasByMesAsync(int id, int year, int month)
        {
            return await _context.AsistenciaClientes
                .Where(a => a.IdCliente == id
                            && a.Fecha.HasValue
                            && a.Fecha.Value.Year == year
                            && a.Fecha.Value.Month == month)
                .OrderBy(a => a.Fecha) // orden ascendente desde el primer día del mes
                .ToListAsync();
        }

        public async Task<IEnumerable<AsistenciaCliente>> GetByYearAsync(int year)
        {
            return await _context.AsistenciaClientes
                .Where(a => a.Fecha.HasValue && a.Fecha.Value.Year == year)
                .OrderBy(a => a.Fecha) // ordenadas por fecha ascendente
                .ToListAsync();
        }

        public async Task<IEnumerable<AsistenciaCliente>> GetLast3MonthsAsync()
        {
            var fechaDesde = DateTime.Now.AddMonths(-3);

            return await _context.AsistenciaClientes
                .Where(a => a.Fecha.HasValue && a.Fecha.Value >= fechaDesde)
                .OrderBy(a => a.Fecha)
                .ToListAsync();
        }

        public async Task<List<PagoClienteDTO>> GetPagosByClienteIdAsync(int idCliente)
        {
            return await _context.PagosClienteMembresia
                .Where(p => p.IdCliente == idCliente)
                .OrderByDescending(p => p.Fecha)
                .Select(p => new PagoClienteDTO
                {
                    Fecha = p.Fecha ?? DateTime.MinValue,
                    Servicio = p.IdServicioNavigation != null ? p.IdServicioNavigation.Descripcion : null,
                    TipoPago = p.IdTipoPagoNavigation != null ? p.IdTipoPagoNavigation.Descripcion : null,
                    //Monto = (decimal?)EF.Property<decimal>(p, "Monto") // si tu modelo tiene ese campo, lo toma
                })
                .ToListAsync();
        }

        public async Task AgregarDetalleAsync(int idCliente, int idServicio)
        {
            // 1️⃣ Insertar en DetallesClienteservicio
            var detalle = new DetallesClienteservicio
            {
                IdCliente = idCliente,
                IdServicio = idServicio,
                Fecha = DateTime.Now
            };
            _context.DetallesClienteservicios.Add(detalle);

            // 2️⃣ Insertar en PagosClienteMembresium con IdTipoPago = 1
            var pago = new PagosClienteMembresium
            {
                IdCliente = idCliente,
                IdServicio = idServicio,
                Fecha = DateTime.Now,
                IdTipoPago = 1
            };
            _context.PagosClienteMembresia.Add(pago);

            // 3️⃣ Guardar ambos cambios
            await _context.SaveChangesAsync();
        }

        public async Task<List<ServiciosClienteDTO>> ObtenerServiciosClienteAsync(int idCliente)
        {
            // Obtener inscripciones
            var inscripciones = await _context.DetallesClienteservicios
                .Where(x => x.IdCliente == idCliente)
                .Include(x => x.IdServicioNavigation)
                .ToListAsync();

            // Obtener pagos
            var pagos = await _context.PagosClienteMembresia
                .Where(x => x.IdCliente == idCliente)
                .Include(x => x.IdServicioNavigation)
                .GroupBy(x => x.IdServicio)
                .Select(g => new
                {
                    IdServicio = g.Key,
                    UltimoPago = g.Max(p => p.Fecha)
                })
                .ToListAsync();

            // Unir datos
            var resultado = inscripciones
                .Select(x => new ServiciosClienteDTO
                {
                    IdServicio = x.IdServicio ?? 0,
                    Servicio = x.IdServicioNavigation?.Descripcion ?? "N/A",
                    FechaInscripcion = x.Fecha,
                    UltimoPago = pagos.FirstOrDefault(p => p.IdServicio == x.IdServicio)?.UltimoPago
                })
                .ToList();

            return resultado;
        }

        public async Task<List<ClienteServicio2DTO>> ObtenerClientesConServiciosAsync()
        {
            return await _context.Clientes
                .Include(c => c.DetallesClienteservicios)
                    .ThenInclude(d => d.IdServicioNavigation)
                .Select(c => new ClienteServicio2DTO
                {
                    IdCliente = c.IdCliente,
                    NombreCompleto = (c.Nombre ?? "") + " " + (c.Apellido ?? ""),
                    Servicios = c.DetallesClienteservicios
                        .Select(d => new Servicio2DTO
                        {
                            IdServicio = d.IdServicioNavigation != null ? d.IdServicioNavigation.IdServicio : 0,
                            Nombre = d.IdServicioNavigation != null ? (d.IdServicioNavigation.Descripcion ?? "") : "",
                            FechaAlta = d.Fecha
                        })
                        .ToList()
                })
                .ToListAsync();
        }
    }
}
