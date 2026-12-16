namespace PraiseEngineering.Api.Models;

public class Machine
{
    public int Id { get; set; }
    public int CategoryId { get; set; }
    public MachineCategory Category { get; set; } = null!;

    public string Slug { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string Accessories { get; set; } = string.Empty;
    public string? ImageKey { get; set; }
    public bool IsActive { get; set; } = true;
    public int SortOrder { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    public ICollection<MachineSpec> Specs { get; set; } = new List<MachineSpec>();
    public ICollection<Enquiry> Enquiries { get; set; } = new List<Enquiry>();
}
