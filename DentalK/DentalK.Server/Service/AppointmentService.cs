using DentalK.Server.Model;

namespace DentalK.Server.Service
{
    public class AppointmentService
    {
        private readonly List<Appointment> _appointments = new();

        public List<Appointment> GetAll() => _appointments;

        public void Add(Appointment a)
        {
            a.Id = _appointments.Count + 1;
            _appointments.Add(a);
        }

        public void Update(Appointment a)
        {
            var existing = _appointments.First(x => x.Id == a.Id);
            existing.PatientName = a.PatientName;
            existing.Phone = a.Phone;
            existing.Doctor = a.Doctor;
            existing.Start = a.Start;
            existing.End = a.End;
            existing.Notes = a.Notes;
        }

        public void Delete(int id)
        {
            var a = _appointments.First(x => x.Id == id);
            _appointments.Remove(a);
        }
    }
}
