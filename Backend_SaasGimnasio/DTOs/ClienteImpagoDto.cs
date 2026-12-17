namespace Backend_SaasGimnasio.DTOs
{
    public class ClienteImpagoDTO
    {
        public int IdCliente { get; set; }

        public string NombreCompleto { get; set; } = string.Empty;

        public string Servicio { get; set; } = string.Empty;

        public DateTime? UltimoPago { get; set; }
    }
}
