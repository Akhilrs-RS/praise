using System.ComponentModel.DataAnnotations;

namespace PraiseEngineering.Api.Dtos;

public record MachineSpecDto(string Label, string Value);

public record MachineResponseDto(
    int Id,
    string Slug,
    string Name,
    string Description,
    string Accessories,
    string? ImageKey,
    bool IsActive,
    int SortOrder,
    IReadOnlyList<MachineSpecDto> Specs);

public record CategoryResponseDto(
    int Id,
    string Slug,
    string Title,
    string Description,
    int SortOrder,
    IReadOnlyList<MachineResponseDto> Products);

public class UpsertSpecItem
{
    [Required, MaxLength(120)]
    public string Label { get; set; } = string.Empty;

    [Required, MaxLength(250)]
    public string Value { get; set; } = string.Empty;
}

public class UpsertMachineRequest
{
    [Range(1, int.MaxValue)]
    public int CategoryId { get; set; }

    [Required, MaxLength(120)]
    public string Slug { get; set; } = string.Empty;

    [Required, MaxLength(160)]
    public string Name { get; set; } = string.Empty;

    [Required, MaxLength(1000)]
    public string Description { get; set; } = string.Empty;

    [MaxLength(500)]
    public string Accessories { get; set; } = string.Empty;

    [MaxLength(120)]
    public string? ImageKey { get; set; }

    public bool IsActive { get; set; } = true;

    public int SortOrder { get; set; }

    public List<UpsertSpecItem> Specs { get; set; } = new();
}
