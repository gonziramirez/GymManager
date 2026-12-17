using System;
using System.Collections.Generic;

namespace Backend_SaasGimnasio.Models;

public partial class TipoSangre
{
    public int IdTipoSangre { get; set; }

    public string? Descripcion { get; set; }

    public virtual ICollection<Cliente> Clientes { get; set; } = new List<Cliente>();
}
