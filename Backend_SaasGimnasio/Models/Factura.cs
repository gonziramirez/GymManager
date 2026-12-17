using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class Factura
{
    public int IdFactura { get; set; }

    public string? NumeroFactura { get; set; }

    public int? IdCliente { get; set; }

    public DateTime? Fecha { get; set; }

    public int? IdTipoPago { get; set; }

    public decimal? Total { get; set; }

    public virtual ICollection<DetallesFactura> DetallesFacturas { get; set; } = new List<DetallesFactura>();

    public virtual Cliente? IdClienteNavigation { get; set; }

    public virtual TiposPago? IdTipoPagoNavigation { get; set; }
}
