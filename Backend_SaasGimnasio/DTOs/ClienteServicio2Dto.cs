namespace Backend_SaasGimnasio.DTOs
{
    public class ClienteServicio2DTO
    {
        public int IdCliente { get; set; }
        public string NombreCompleto { get; set; } = string.Empty;
        public List<Servicio2DTO> Servicios { get; set; } = new();
    }
}