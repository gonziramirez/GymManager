using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class Inscripcione
{
    public int IdInscripcion { get; set; }

    public int? IdCliente { get; set; }

    public int? IdSucursal { get; set; }

    public DateTime? Fecha { get; set; }

    public virtual Cliente? IdClienteNavigation { get; set; }

    public virtual Sucursale? IdSucursalNavigation { get; set; }
}
