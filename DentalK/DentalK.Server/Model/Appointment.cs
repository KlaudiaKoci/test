namespace DentalK.Server.Model
{
    public class Appointment
    {
        public int Id { get; set; }
        public string PatientName { get; set; }
        public string Phone { get; set; }
        public string Doctor { get; set; }
        public DateTime Start { get; set; }
        public DateTime End { get; set; }
        public string Notes { get; set; }
    }
}
