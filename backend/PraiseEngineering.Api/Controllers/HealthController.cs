using Microsoft.AspNetCore.Mvc;
using PraiseEngineering.Api.Data;

namespace PraiseEngineering.Api.Controllers;

[ApiController]
[Route("api/health")]
public class HealthController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> Get(CancellationToken ct)
    {
        var dbConnected = false;
        try
        {
            dbConnected = await db.Database.CanConnectAsync(ct);
        }
        catch
        {
            dbConnected = false;
        }

        var payload = new
        {
            status = dbConnected ? "ok" : "degraded",
            databaseConnected = dbConnected,
            timestampUtc = DateTime.UtcNow
        };

        return dbConnected ? Ok(payload) : StatusCode(StatusCodes.Status503ServiceUnavailable, payload);
    }
}
