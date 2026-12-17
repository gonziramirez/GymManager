namespace Backend_SaasGimnasio.DTOs
{
    public class ServiciosClienteDTO
    {
        public int IdServicio { get; set; }
        public string Servicio { get; set; } = string.Empty;
        public DateTime? FechaInscripcion { get; set; }
        public DateTime? UltimoPago { get; set; }
    }
}
