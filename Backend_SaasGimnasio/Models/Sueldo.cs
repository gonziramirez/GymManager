using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class Sueldo
{
    public int IdSueldo { get; set; }

    public int? IdEmpleado { get; set; }

    public decimal Monto { get; set; }

    public DateTime FechaInicio { get; set; }

    public virtual Empleado? IdEmpleadoNavigation { get; set; }
}
