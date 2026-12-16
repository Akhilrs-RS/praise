namespace PraiseEngineering.Api.Models;

public class SiteSetting
{
    public int Id { get; set; }
    public string WhatsAppNumber { get; set; } = "910000000000";
    public string PhoneDisplay { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string WorkshopAddress { get; set; } = string.Empty;
    public string FactoryAddress { get; set; } = string.Empty;
    public string WorkingHours { get; set; } = "Mon – Sat, 9:00 AM – 6:00 PM";
    public string Region { get; set; } = "Kerala, India";
    public string MapsUrl { get; set; } =
        "https://www.google.com/maps/search/?api=1&query=Praise+Engineering+Works";
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}
