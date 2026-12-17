namespace Backend_SaasGimnasio.DTOs
{
    public class ClienteNuevoDTO
    {
        public string Dni { get; set; }
        public string Nombre { get; set; }
        public string Apellido { get; set; }
        public string Telefono { get; set; }
        public string Email { get; set; }
        public string DirCalle { get; set; }
        public string DirNumero { get; set; }
        public int? IdTipoSangre { get; set; }
    }
}
