using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class Sucursale
{
    public int IdSucursal { get; set; }

    public string? DirCalle { get; set; }

    public string? DirNumero { get; set; }

    public virtual ICollection<DetallesEmpleadoSucursal> DetallesEmpleadoSucursals { get; set; } = new List<DetallesEmpleadoSucursal>();

    public virtual ICollection<DetallesServicioSucursal> DetallesServicioSucursals { get; set; } = new List<DetallesServicioSucursal>();

    public virtual ICollection<Inscripcione> Inscripciones { get; set; } = new List<Inscripcione>();

    public virtual ICollection<MovimientosStock> MovimientosStocks { get; set; } = new List<MovimientosStock>();

    public virtual ICollection<Stock> Stocks { get; set; } = new List<Stock>();
}
