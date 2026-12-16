using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PraiseEngineering.Api.Data;
using PraiseEngineering.Api.Dtos;
using PraiseEngineering.Api.Models;

namespace PraiseEngineering.Api.Controllers;

[ApiController]
[Route("api/machines")]
public class CatalogController(AppDbContext db) : ControllerBase
{
    internal static MachineResponseDto ToMachineDto(Machine machine) =>
        new(
            machine.Id,
            machine.Slug,
            machine.Name,
            machine.Description,
            machine.Accessories,
            machine.ImageKey,
            machine.IsActive,
            machine.SortOrder,
            machine.Specs
                .OrderBy(s => s.SortOrder)
                .ThenBy(s => s.Id)
                .Select(s => new MachineSpecDto(s.Label, s.Value))
                .ToList());

    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<CategoryResponseDto>>> GetAll(CancellationToken ct)
    {
        var categories = await db.MachineCategories
            .AsNoTracking()
            .Include(c => c.Machines.Where(m => m.IsActive))
            .ThenInclude(m => m.Specs)
            .OrderBy(c => c.SortOrder)
            .ThenBy(c => c.Id)
            .ToListAsync(ct);

        var result = categories
            .Select(c => new CategoryResponseDto(
                c.Id,
                c.Slug,
                c.Title,
                c.Description,
                c.SortOrder,
                c.Machines
                    .OrderBy(m => m.SortOrder)
                    .ThenBy(m => m.Id)
                    .Select(ToMachineDto)
                    .ToList()))
            .ToList();

        return Ok(result);
    }

    [HttpGet("{slug}")]
    public async Task<ActionResult<MachineResponseDto>> GetBySlug(string slug, CancellationToken ct)
    {
        var machine = await db.Machines
            .AsNoTracking()
            .Include(m => m.Specs)
            .FirstOrDefaultAsync(m => m.Slug == slug && m.IsActive, ct);

        return machine is null ? NotFound() : Ok(ToMachineDto(machine));
    }
}
