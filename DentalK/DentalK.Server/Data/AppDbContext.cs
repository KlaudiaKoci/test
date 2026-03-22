

using DentalK.Server.Model;
using Microsoft.EntityFrameworkCore;



namespace DentalK.Server.Data
{

    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Appointment> Appointments { get; set; }
    }
}
