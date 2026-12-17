using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class Proveedore
{
    public int IdProveedor { get; set; }

    public string? RazonSocial { get; set; }

    public string? Cuit { get; set; }

    public string? Telefono { get; set; }

    public string? Email { get; set; }

    public string? Direccion { get; set; }

    public DateTime? FechaAlta { get; set; }

    public virtual ICollection<DetallesProveedorProducto> DetallesProveedorProductos { get; set; } = new List<DetallesProveedorProducto>();
}
