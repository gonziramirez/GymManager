namespace Backend_SaasGimnasio.DTOs
{
    public class ResumenAsistenciaClienteDTO
    {
        public DateTime? UltimaAsistencia { get; set; }
        public int TotalAsistencias { get; set; }
        public int TotalAsistenciasMes { get; set; }
        public int? HoraFavorita { get; set; }
    }
}
