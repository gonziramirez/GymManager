using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class TiposPago
{
    public int IdTipoPago { get; set; }

    public string? Descripcion { get; set; }

    public virtual ICollection<Factura> Facturas { get; set; } = new List<Factura>();

    public virtual ICollection<PagosClienteMembresium> PagosClienteMembresia { get; set; } = new List<PagosClienteMembresium>();
}
