using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class Rutina
{
    public int IdRutina { get; set; }

    public int? IdCliente { get; set; }

    public int? IdEmpleado { get; set; }

    public DateTime? Fecha { get; set; }

    public virtual ICollection<DetallesEjercicioRutina> DetallesEjercicioRutinas { get; set; } = new List<DetallesEjercicioRutina>();

    public virtual Cliente? IdClienteNavigation { get; set; }

    public virtual Empleado? IdEmpleadoNavigation { get; set; }
}
