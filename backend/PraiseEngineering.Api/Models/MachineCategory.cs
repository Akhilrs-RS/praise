namespace PraiseEngineering.Api.Models;

public class MachineCategory
{
    public int Id { get; set; }
    public string Slug { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public int SortOrder { get; set; }

    public ICollection<Machine> Machines { get; set; } = new List<Machine>();
}
