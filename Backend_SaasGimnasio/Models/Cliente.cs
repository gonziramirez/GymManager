using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class Cliente
{
    public int IdCliente { get; set; }

    public string? Dni { get; set; }

    public string? Nombre { get; set; }

    public string? Apellido { get; set; }

    public string? Telefono { get; set; }

    public string? Email { get; set; }

    public string? DirCalle { get; set; }

    public string? DirNumero { get; set; }

    public int? IdTipoSangre { get; set; }

    public virtual ICollection<AsistenciaCliente> AsistenciaClientes { get; set; } = new List<AsistenciaCliente>();

    public virtual ICollection<DetallesClienteservicio> DetallesClienteservicios { get; set; } = new List<DetallesClienteservicio>();

    public virtual ICollection<Factura> Facturas { get; set; } = new List<Factura>();

    public virtual TipoSangre? IdTipoSangreNavigation { get; set; }

    public virtual ICollection<Inscripcione> Inscripciones { get; set; } = new List<Inscripcione>();

    public virtual ICollection<PagosClienteMembresium> PagosClienteMembresia { get; set; } = new List<PagosClienteMembresium>();

    public virtual ICollection<Rutina> Rutinas { get; set; } = new List<Rutina>();
}
