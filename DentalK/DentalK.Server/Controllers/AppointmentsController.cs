
using DentalK.Server.Data;
using DentalK.Server.Model;
using Microsoft.AspNetCore.Mvc;

namespace DentalK.Server.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AppointmentsController : ControllerBase
{
    private readonly AppDbContext _context;

    public AppointmentsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public IActionResult GetAll()
        => Ok(_context.Appointments.ToList());

    [HttpPost]
    public IActionResult Create(Appointment a)
    {
        _context.Appointments.Add(a);
        _context.SaveChanges();
        return Ok(a);
    }

    [HttpPut("{id}")]
    public IActionResult Update(int id, Appointment a)
    {
        var ex = _context.Appointments.Find(id);
        if (ex == null) return NotFound();

        ex.PatientName = a.PatientName;
        ex.Phone = a.Phone;
        ex.Doctor = a.Doctor;
        ex.Start = a.Start;
        ex.End = a.End;
        ex.Notes = a.Notes;

        _context.SaveChanges();
        return Ok(ex);
    }

    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        var a = _context.Appointments.Find(id);
        if (a == null) return NotFound();

        _context.Appointments.Remove(a);
        _context.SaveChanges();

        return Ok();
    }

    [HttpGet("today")]
    public IActionResult Today()
    {
        var today = DateTime.Today;

        var list = _context.Appointments
            .Where(x => x.Start.Date == today)
            .Select(x => new { x.PatientName })
            .ToList();

        return Ok(list);
    }
}