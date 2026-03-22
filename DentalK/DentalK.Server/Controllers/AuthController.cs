
using DentalK.Server.Model;
using Microsoft.AspNetCore.Mvc;


[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    [HttpPost("login")]
    public IActionResult Login(LoginModel model)
    {
        if (model.Username == "admin" && model.Password == "password")
            return Ok(new { token = "fake-token" });

        return Unauthorized();
    }
}


