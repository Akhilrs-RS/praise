using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PraiseEngineering.Api.Data;
using PraiseEngineering.Api.Dtos;
using PraiseEngineering.Api.Services;

namespace PraiseEngineering.Api.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController(AppDbContext db, JwtTokenService jwtService) : ControllerBase
{
    [HttpPost("login")]
    public async Task<ActionResult<LoginResponse>> Login(
        [FromBody] LoginRequest request,
        CancellationToken ct)
    {
        var username = request.Username.Trim();
        var user = await db.AdminUsers
            .AsNoTracking()
            .FirstOrDefaultAsync(u => u.Username == username, ct);

        if (user is null || !BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash))
        {
            return Unauthorized(new { message = "Invalid username or password." });
        }

        var (token, expiresAtUtc) = jwtService.CreateToken(user);
        return Ok(new LoginResponse(token, expiresAtUtc, user.Username, user.Role));
    }
}
