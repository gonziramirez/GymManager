using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class TiposMovimineto
{
    public int IdtipoMovimiento { get; set; }

    public string? Descripcion { get; set; }

    public virtual ICollection<MovimientosStock> MovimientosStocks { get; set; } = new List<MovimientosStock>();
}
