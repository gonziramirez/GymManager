using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class Stock
{
    public int IdStock { get; set; }

    public int IdProducto { get; set; }

    public int IdSucursal { get; set; }

    public int Cantidad { get; set; }

    public DateTime? FechaActualizacion { get; set; }

    public virtual Producto IdProductoNavigation { get; set; } = null!;

    public virtual Sucursale IdSucursalNavigation { get; set; } = null!;
}
