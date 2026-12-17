namespace Backend_SaasGimnasio.DTOs
{
    public class PagoClienteDTO
    {
        public DateTime Fecha { get; set; }
        public string? Servicio { get; set; }
        public string? TipoPago { get; set; }
        //public decimal? Monto { get; set; }  // opcional, si existe en tu modelo real
    }
}
