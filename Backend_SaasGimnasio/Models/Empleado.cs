using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class Empleado
{
    public int IdEmpleado { get; set; }

    public string? Dni { get; set; }

    public string? Nombre { get; set; }

    public string? Apellido { get; set; }

    public string? Telefono { get; set; }

    public string? DirCalle { get; set; }

    public string? DirNumero { get; set; }

    public int? IdRol { get; set; }

    public virtual ICollection<DetallesEmpleadoSucursal> DetallesEmpleadoSucursals { get; set; } = new List<DetallesEmpleadoSucursal>();

    public virtual Role? IdRolNavigation { get; set; }

    public virtual ICollection<Rutina> Rutinas { get; set; } = new List<Rutina>();

    public virtual ICollection<Sueldo> Sueldos { get; set; } = new List<Sueldo>();
}
