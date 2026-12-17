using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class Ejercicio
{
    public int IdEjercicio { get; set; }

    public string? Descripcion { get; set; }

    public int? IdMusculo { get; set; }

    public virtual ICollection<DetallesEjercicioRutina> DetallesEjercicioRutinas { get; set; } = new List<DetallesEjercicioRutina>();

    public virtual Musculo? IdMusculoNavigation { get; set; }
}
