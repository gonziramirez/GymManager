using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class MovimientosStock
{
    public int IdMovimiento { get; set; }

    public int? IdProducto { get; set; }

    public int? IdSucursal { get; set; }

    public int? IdtipoMovimiento { get; set; }

    public int? Cantidad { get; set; }

    public DateTime? FechaMovimiento { get; set; }

    public string? Usuario { get; set; }

    public string? Observaciones { get; set; }

    public virtual Producto? IdProductoNavigation { get; set; }

    public virtual Sucursale? IdSucursalNavigation { get; set; }

    public virtual TiposMovimineto? IdtipoMovimientoNavigation { get; set; }
}
