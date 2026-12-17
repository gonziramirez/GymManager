using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class DetallesServicioSucursal
{
    public int Iddetalle { get; set; }

    public int? IdServicio { get; set; }

    public int? IdSucursal { get; set; }

    public virtual Servicio? IdServicioNavigation { get; set; }

    public virtual Sucursale? IdSucursalNavigation { get; set; }
}
