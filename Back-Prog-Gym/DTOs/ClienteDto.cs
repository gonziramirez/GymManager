namespace Back_Prog_Gym.DTOs
{
    public class ClienteDto
    {
        public string Nombre { get; set; }
        public string Apellido { get; set; }
        public string Dni { get; set; }
        public string NombreCompleto => $"{Nombre} {Apellido}";
    }
}
