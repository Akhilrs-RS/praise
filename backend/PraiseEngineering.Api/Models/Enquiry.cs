namespace PraiseEngineering.Api.Models;

public class Enquiry
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string? Email { get; set; }

    public int? MachineId { get; set; }
    public Machine? Machine { get; set; }

    public string MachineName { get; set; } = string.Empty;
    public string? Message { get; set; }
    public string Status { get; set; } = "New";
    public string? Notes { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
