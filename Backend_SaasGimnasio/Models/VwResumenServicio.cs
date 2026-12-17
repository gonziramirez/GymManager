using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class VwResumenServicio
{
    public int IdServicio { get; set; }

    public string? Servicio { get; set; }

    public int? TotalInscriptos { get; set; }

    public int? AsistenciasHoy { get; set; }

    public decimal? MediaAsistenciasDiaria { get; set; }
}
