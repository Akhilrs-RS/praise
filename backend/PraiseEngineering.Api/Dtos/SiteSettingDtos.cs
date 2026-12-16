using System.ComponentModel.DataAnnotations;

namespace PraiseEngineering.Api.Dtos;

public record SiteSettingDto(
    string WhatsAppNumber,
    string PhoneDisplay,
    string Email,
    string WorkshopAddress,
    string FactoryAddress,
    string WorkingHours,
    string Region,
    string MapsUrl);

public class UpdateSiteSettingRequest
{
    [Required, MaxLength(32)]
    public string WhatsAppNumber { get; set; } = string.Empty;

    [MaxLength(64)]
    public string PhoneDisplay { get; set; } = string.Empty;

    [MaxLength(180)]
    public string Email { get; set; } = string.Empty;

    [MaxLength(400)]
    public string WorkshopAddress { get; set; } = string.Empty;

    [MaxLength(400)]
    public string FactoryAddress { get; set; } = string.Empty;

    [Required, MaxLength(160)]
    public string WorkingHours { get; set; } = string.Empty;

    [Required, MaxLength(160)]
    public string Region { get; set; } = string.Empty;

    [Required, MaxLength(500)]
    public string MapsUrl { get; set; } = string.Empty;
}
