using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class VwTop3ClientesMayorConcurrencium
{
    public int IdCliente { get; set; }

    public string? Cliente { get; set; }

    public int? CantidadAsistencias { get; set; }
}
