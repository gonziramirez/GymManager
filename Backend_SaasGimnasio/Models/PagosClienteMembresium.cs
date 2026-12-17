using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class PagosClienteMembresium
{
    public int IdPago { get; set; }

    public int? IdCliente { get; set; }

    public int? IdServicio { get; set; }

    public DateTime? Fecha { get; set; }

    public int? IdTipoPago { get; set; }

    public virtual Cliente? IdClienteNavigation { get; set; }

    public virtual Servicio? IdServicioNavigation { get; set; }

    public virtual TiposPago? IdTipoPagoNavigation { get; set; }
}
