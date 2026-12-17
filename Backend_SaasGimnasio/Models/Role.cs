using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class Role
{
    public int IdRol { get; set; }

    public string? Descripcion { get; set; }

    public virtual ICollection<Empleado> Empleados { get; set; } = new List<Empleado>();
}
