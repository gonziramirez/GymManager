using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class Musculo
{
    public int IdMusculo { get; set; }

    public string? Descripcion { get; set; }

    public virtual ICollection<Ejercicio> Ejercicios { get; set; } = new List<Ejercicio>();
}
