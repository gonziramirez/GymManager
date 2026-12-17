namespace Backend_SaasGimnasio.DTOs
{
    public class AsistenciaMensualDTO
    {
        public int Mes { get; set; }       // 1 = Enero, 2 = Febrero, ...
        public int Cantidad { get; set; }  // cantidad de asistencias
    }
}
