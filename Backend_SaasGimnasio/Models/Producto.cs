using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class Producto
{
    public int IdProducto { get; set; }

    public string? Descripcion { get; set; }

    public string? DescripcionLarga { get; set; }

    public decimal? Precio { get; set; }

    public bool? Estado { get; set; }

    public DateTime? FechaAlta { get; set; }

    public virtual ICollection<DetallesFactura> DetallesFacturas { get; set; } = new List<DetallesFactura>();

    public virtual ICollection<DetallesProveedorProducto> DetallesProveedorProductos { get; set; } = new List<DetallesProveedorProducto>();

    public virtual ICollection<MovimientosStock> MovimientosStocks { get; set; } = new List<MovimientosStock>();

    public virtual ICollection<Stock> Stocks { get; set; } = new List<Stock>();
}
