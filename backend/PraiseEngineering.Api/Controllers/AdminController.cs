using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PraiseEngineering.Api.Data;
using PraiseEngineering.Api.Dtos;
using PraiseEngineering.Api.Models;

namespace PraiseEngineering.Api.Controllers;

[ApiController]
[Authorize(Roles = "Admin")]
[Route("api/admin")]
public class AdminController(AppDbContext db) : ControllerBase
{
    private static readonly HashSet<string> AllowedStatuses =
        new(StringComparer.OrdinalIgnoreCase) { "New", "Contacted", "Quoted", "Closed" };

    [HttpGet("enquiries")]
    public async Task<ActionResult<IReadOnlyList<EnquiryAdminDto>>> ListEnquiries(
        [FromQuery] string? status,
        CancellationToken ct)
    {
        var query = db.Enquiries.AsNoTracking().AsQueryable();

        if (!string.IsNullOrWhiteSpace(status))
        {
            if (!AllowedStatuses.Contains(status.Trim()))
            {
                return BadRequest(new { message = "Invalid enquiry status filter." });
            }

            var normalized = AllowedStatuses.First(s => s.Equals(status.Trim(), StringComparison.OrdinalIgnoreCase));
            query = query.Where(e => e.Status == normalized);
        }

        var items = await query
            .OrderByDescending(e => e.CreatedAt)
            .Select(e => new EnquiryAdminDto(
                e.Id,
                e.Name,
                e.Phone,
                e.Email,
                e.MachineId,
                e.MachineName,
                e.Message,
                e.Status,
                e.Notes,
                e.CreatedAt))
            .ToListAsync(ct);

        return Ok(items);
    }

    [HttpPatch("enquiries/{id:int}")]
    public async Task<ActionResult<EnquiryAdminDto>> UpdateEnquiry(
        int id,
        [FromBody] UpdateEnquiryStatusRequest request,
        CancellationToken ct)
    {
        var status = request.Status.Trim();
        var canonicalStatus = AllowedStatuses.FirstOrDefault(
            s => s.Equals(status, StringComparison.OrdinalIgnoreCase));
        if (canonicalStatus is null)
        {
            return BadRequest(new { message = "Status must be one of: New, Contacted, Quoted, Closed." });
        }

        var enquiry = await db.Enquiries.FirstOrDefaultAsync(e => e.Id == id, ct);
        if (enquiry is null)
        {
            return NotFound();
        }

        enquiry.Status = canonicalStatus;
        enquiry.Notes = string.IsNullOrWhiteSpace(request.Notes) ? null : request.Notes.Trim();
        await db.SaveChangesAsync(ct);

        return Ok(new EnquiryAdminDto(
            enquiry.Id,
            enquiry.Name,
            enquiry.Phone,
            enquiry.Email,
            enquiry.MachineId,
            enquiry.MachineName,
            enquiry.Message,
            enquiry.Status,
            enquiry.Notes,
            enquiry.CreatedAt));
    }

    [HttpPost("machines")]
    public async Task<ActionResult<MachineResponseDto>> CreateMachine(
        [FromBody] UpsertMachineRequest request,
        CancellationToken ct)
    {
        if (!await db.MachineCategories.AnyAsync(c => c.Id == request.CategoryId, ct))
        {
            return BadRequest(new { message = "Referenced category does not exist." });
        }

        var slug = request.Slug.Trim().ToLowerInvariant();
        if (await db.Machines.AnyAsync(m => m.Slug == slug, ct))
        {
            return Conflict(new { message = "A machine with this slug already exists." });
        }

        var machine = new Machine
        {
            CategoryId = request.CategoryId,
            Slug = slug,
            Name = request.Name.Trim(),
            Description = request.Description.Trim(),
            Accessories = request.Accessories.Trim(),
            ImageKey = string.IsNullOrWhiteSpace(request.ImageKey) ? null : request.ImageKey.Trim(),
            IsActive = request.IsActive,
            SortOrder = request.SortOrder,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow,
            Specs = request.Specs.Select((s, index) => new MachineSpec
            {
                Label = s.Label.Trim(),
                Value = s.Value.Trim(),
                SortOrder = index + 1
            }).ToList()
        };

        db.Machines.Add(machine);
        await db.SaveChangesAsync(ct);

        return CreatedAtAction(
            nameof(CatalogController.GetBySlug),
            "Catalog",
            new { slug = machine.Slug },
            CatalogController.ToMachineDto(machine));
    }

    [HttpPut("machines/{id:int}")]
    public async Task<ActionResult<MachineResponseDto>> UpdateMachine(
        int id,
        [FromBody] UpsertMachineRequest request,
        CancellationToken ct)
    {
        var machine = await db.Machines
            .Include(m => m.Specs)
            .FirstOrDefaultAsync(m => m.Id == id, ct);

        if (machine is null)
        {
            return NotFound();
        }

        if (!await db.MachineCategories.AnyAsync(c => c.Id == request.CategoryId, ct))
        {
            return BadRequest(new { message = "Referenced category does not exist." });
        }

        var slug = request.Slug.Trim().ToLowerInvariant();
        if (await db.Machines.AnyAsync(m => m.Slug == slug && m.Id != id, ct))
        {
            return Conflict(new { message = "Another machine already uses this slug." });
        }

        machine.CategoryId = request.CategoryId;
        machine.Slug = slug;
        machine.Name = request.Name.Trim();
        machine.Description = request.Description.Trim();
        machine.Accessories = request.Accessories.Trim();
        machine.ImageKey = string.IsNullOrWhiteSpace(request.ImageKey) ? null : request.ImageKey.Trim();
        machine.IsActive = request.IsActive;
        machine.SortOrder = request.SortOrder;
        machine.UpdatedAt = DateTime.UtcNow;

        db.MachineSpecs.RemoveRange(machine.Specs);
        machine.Specs = request.Specs.Select((s, index) => new MachineSpec
        {
            Label = s.Label.Trim(),
            Value = s.Value.Trim(),
            SortOrder = index + 1
        }).ToList();

        await db.SaveChangesAsync(ct);

        return Ok(CatalogController.ToMachineDto(machine));
    }

    [HttpDelete("machines/{id:int}")]
    public async Task<IActionResult> DeleteMachine(int id, CancellationToken ct)
    {
        var machine = await db.Machines.FirstOrDefaultAsync(m => m.Id == id, ct);
        if (machine is null)
        {
            return NotFound();
        }

        db.Machines.Remove(machine);
        await db.SaveChangesAsync(ct);
        return NoContent();
    }

    [HttpPut("site-settings")]
    public async Task<ActionResult<SiteSettingDto>> UpdateSiteSettings(
        [FromBody] UpdateSiteSettingRequest request,
        CancellationToken ct)
    {
        var settings = await db.SiteSettings.FirstOrDefaultAsync(ct);
        if (settings is null)
        {
            settings = new SiteSetting();
            db.SiteSettings.Add(settings);
        }

        settings.WhatsAppNumber = request.WhatsAppNumber.Trim();
        settings.PhoneDisplay = request.PhoneDisplay.Trim();
        settings.Email = request.Email.Trim();
        settings.WorkshopAddress = request.WorkshopAddress.Trim();
        settings.FactoryAddress = request.FactoryAddress.Trim();
        settings.WorkingHours = request.WorkingHours.Trim();
        settings.Region = request.Region.Trim();
        settings.MapsUrl = request.MapsUrl.Trim();
        settings.UpdatedAt = DateTime.UtcNow;

        await db.SaveChangesAsync(ct);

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
