using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class DetallesClienteservicio
{
    public int IdDetalle { get; set; }

    public int? IdCliente { get; set; }

    public int? IdServicio { get; set; }

    public DateTime? Fecha { get; set; }

    public virtual Cliente? IdClienteNavigation { get; set; }

    public virtual Servicio? IdServicioNavigation { get; set; }
}
