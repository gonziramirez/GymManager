using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class AsistenciaCliente
{
    public int IdAsistencia { get; set; }

    public int? IdCliente { get; set; }

    public DateTime? Fecha { get; set; }

    public virtual Cliente? IdClienteNavigation { get; set; }
}
