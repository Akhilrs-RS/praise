using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PraiseEngineering.Api.Data;
using PraiseEngineering.Api.Dtos;
using PraiseEngineering.Api.Models;

namespace PraiseEngineering.Api.Controllers;

[ApiController]
[Route("api/enquiries")]
public class EnquiriesController(AppDbContext db) : ControllerBase
{
    [HttpPost]
    public async Task<ActionResult<CreateEnquiryResponse>> Create(
        [FromBody] CreateEnquiryRequest request,
        CancellationToken ct)
    {
        var machineName = request.MachineName.Trim();
        var matchedMachine = await db.Machines
            .AsNoTracking()
            .FirstOrDefaultAsync(m => m.Name == machineName && m.IsActive, ct);

        var enquiry = new Enquiry
        {
            Name = request.Name.Trim(),
            Phone = request.Phone.Trim(),
            Email = string.IsNullOrWhiteSpace(request.Email) ? null : request.Email.Trim(),
            MachineId = matchedMachine?.Id,
            MachineName = machineName,
            Message = string.IsNullOrWhiteSpace(request.Message) ? null : request.Message.Trim(),
            Status = "New",
            CreatedAt = DateTime.UtcNow
        };

        db.Enquiries.Add(enquiry);
        await db.SaveChangesAsync(ct);

        var settings = await db.SiteSettings.AsNoTracking().FirstOrDefaultAsync(ct);
        var whatsappNumber = settings?.WhatsAppNumber ?? "910000000000";
        var summary =
            $"Hello Praise Engineering Works,\nRef: PEW-{enquiry.Id}\nName: {enquiry.Name}\nPhone: {enquiry.Phone}\nEmail: {enquiry.Email ?? "-"}\nMachine: {enquiry.MachineName}\nMessage: {enquiry.Message ?? "-"}";
        var whatsappUrl = $"https://wa.me/{whatsappNumber}?text={Uri.EscapeDataString(summary)}";

        return Created(
            $"/api/admin/enquiries/{enquiry.Id}",
            new CreateEnquiryResponse(enquiry.Id, enquiry.Status, enquiry.CreatedAt, whatsappUrl));
    }
}
