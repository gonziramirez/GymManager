namespace Backend_SaasGimnasio.DTOs
{
    public class Servicio2DTO
    {
        public int IdServicio { get; set; }
        public string Nombre { get; set; } = string.Empty; // vamos a mapear desde Servicio.Descripcion
        public DateTime? FechaAlta { get; set; }
    }
}
