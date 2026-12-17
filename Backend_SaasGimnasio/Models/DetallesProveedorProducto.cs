using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class DetallesProveedorProducto
{
    public int IdDetalle { get; set; }

    public int IdProveedor { get; set; }

    public int IdProducto { get; set; }

    public decimal PrecioCompra { get; set; }

    public DateTime? FechaUltimaCompra { get; set; }

    public virtual Producto IdProductoNavigation { get; set; } = null!;

    public virtual Proveedore IdProveedorNavigation { get; set; } = null!;
}
