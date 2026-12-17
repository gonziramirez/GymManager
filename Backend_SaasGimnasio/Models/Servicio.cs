using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class Servicio
{
    public int IdServicio { get; set; }

    public string? Descripcion { get; set; }

    public decimal? Precio { get; set; }

    public virtual ICollection<DetallesClienteservicio> DetallesClienteservicios { get; set; } = new List<DetallesClienteservicio>();

    public virtual ICollection<DetallesHorarioServicio> DetallesHorarioServicios { get; set; } = new List<DetallesHorarioServicio>();

    public virtual ICollection<DetallesServicioSucursal> DetallesServicioSucursals { get; set; } = new List<DetallesServicioSucursal>();

    public virtual ICollection<PagosClienteMembresium> PagosClienteMembresia { get; set; } = new List<PagosClienteMembresium>();
}
