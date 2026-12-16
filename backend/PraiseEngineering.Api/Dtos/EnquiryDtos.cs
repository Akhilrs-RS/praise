using System.ComponentModel.DataAnnotations;

namespace PraiseEngineering.Api.Dtos;

public class CreateEnquiryRequest
{
    [Required, MaxLength(160)]
    public string Name { get; set; } = string.Empty;

    [Required, MaxLength(40)]
    public string Phone { get; set; } = string.Empty;

    [EmailAddress, MaxLength(180)]
    public string? Email { get; set; }

    [Required, MaxLength(180)]
    public string MachineName { get; set; } = string.Empty;

    [MaxLength(2000)]
    public string? Message { get; set; }
}

public record CreateEnquiryResponse(
    int Id,
    string Status,
    DateTime CreatedAt,
    string WhatsAppUrl);

public record EnquiryAdminDto(
    int Id,
    string Name,
    string Phone,
    string? Email,
    int? MachineId,
    string MachineName,
    string? Message,
    string Status,
    string? Notes,
    DateTime CreatedAt);

public class UpdateEnquiryStatusRequest
{
    [Required, MaxLength(32)]
    public string Status { get; set; } = string.Empty;

    [MaxLength(1000)]
    public string? Notes { get; set; }
}
