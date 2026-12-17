using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class DetallesEjercicioRutina
{
    public int IdDetalle { get; set; }

    public int? IdRutina { get; set; }

    public int? IdEjercicio { get; set; }

    public int? Repeticiones { get; set; }

    public int? Rm { get; set; }

    public string? Dia { get; set; }

    public virtual Ejercicio? IdEjercicioNavigation { get; set; }

    public virtual Rutina? IdRutinaNavigation { get; set; }
}
