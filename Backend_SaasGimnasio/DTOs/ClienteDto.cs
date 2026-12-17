namespace Backend_SaasGimnasio.DTOs
{
    public class ClienteDTO
    {
        public int IdCliente { get; set; }
        public string? NombreCompleto { get; set; }
        public string? Dni { get; set; }
        public string? Telefono { get; set; }
        public string? Email { get; set; }
        public string? TipoSangre { get; set; }
    }
}
