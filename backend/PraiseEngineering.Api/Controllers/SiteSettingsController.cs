using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PraiseEngineering.Api.Data;
using PraiseEngineering.Api.Dtos;

namespace PraiseEngineering.Api.Controllers;

[ApiController]
[Route("api/site-settings")]
public class SiteSettingsController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<SiteSettingDto>> Get(CancellationToken ct)
    {
        var settings = await db.SiteSettings.AsNoTracking().FirstOrDefaultAsync(ct);
        if (settings is null)
        {
            return Ok(new SiteSettingDto(
                "910000000000",
                string.Empty,
                string.Empty,
                string.Empty,
                string.Empty,
                "Mon – Sat, 9:00 AM – 6:00 PM",
                "Kerala, India",
                "https://www.google.com/maps/search/?api=1&query=Praise+Engineering+Works"));
        }

        return Ok(new SiteSettingDto(
            settings.WhatsAppNumber,
            settings.PhoneDisplay,
            settings.Email,
            settings.WorkshopAddress,
            settings.FactoryAddress,
            settings.WorkingHours,
            settings.Region,
            settings.MapsUrl));
    }
}
