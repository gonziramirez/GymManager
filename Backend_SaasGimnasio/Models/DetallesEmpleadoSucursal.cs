using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class DetallesEmpleadoSucursal
{
    public int IdDetalle { get; set; }

    public int? IdEmpleado { get; set; }

    public int? IdSucursal { get; set; }

    public virtual Empleado? IdEmpleadoNavigation { get; set; }

    public virtual Sucursale? IdSucursalNavigation { get; set; }
}
