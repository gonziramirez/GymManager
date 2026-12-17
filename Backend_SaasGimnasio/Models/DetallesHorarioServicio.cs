using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class DetallesHorarioServicio
{
    public int IdDetalle { get; set; }

    public int? IdServicio { get; set; }

    public int? Dia { get; set; }

    public TimeOnly? HoraInicio { get; set; }

    public TimeOnly? HoraFinT { get; set; }

    public virtual Servicio? IdServicioNavigation { get; set; }
}
