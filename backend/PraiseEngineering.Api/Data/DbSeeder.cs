using Microsoft.EntityFrameworkCore;
using PraiseEngineering.Api.Models;

namespace PraiseEngineering.Api.Data;

public static class DbSeeder
{
    public static async Task SeedAsync(AppDbContext db, IConfiguration config, CancellationToken ct = default)
    {
        if (!await db.SiteSettings.AnyAsync(ct))
        {
            db.SiteSettings.Add(new SiteSetting
            {
                WhatsAppNumber = "910000000000",
                PhoneDisplay = string.Empty,
                Email = string.Empty,
                WorkshopAddress = string.Empty,
                FactoryAddress = string.Empty,
                WorkingHours = "Mon – Sat, 9:00 AM – 6:00 PM",
                Region = "Kerala, India",
                MapsUrl = "https://www.google.com/maps/search/?api=1&query=Praise+Engineering+Works",
                UpdatedAt = DateTime.UtcNow
            });
        }

        if (!await db.MachineCategories.AnyAsync(ct))
        {
            var categories = new List<MachineCategory>
            {
                new()
                {
                    Slug = "concrete-brick-making-machines",
                    Title = "Concrete brick making machines",
                    Description = "Presses, mixers, and moulds for hollow blocks, solid blocks, and concrete bricks.",
                    SortOrder = 1,
                    Machines = new List<Machine>
                    {
                        new()
                        {
                            Slug = "hydraulic-brick-machine",
                            Name = "Hydraulic brick machine",
                            Description = "Presses dense hollow blocks, solid concrete blocks, and bricks under hydraulic pressure for steady daily yard output.",
                            Accessories = "Moulds in your block sizes, pallets, hydraulic fittings",
                            ImageKey = "hydraulic-brick-machine",
                            SortOrder = 1
                        },
                        new()
                        {
                            Slug = "hopper-concrete-mixer",
                            Name = "Hopper concrete mixer",
                            Description = "Mixes concrete uniformly and discharges through a tipping hopper for fast batch turnaround.",
                            Accessories = "Tipping hopper, drive unit, spare blades",
                            ImageKey = "hopper-concrete-mixer",
                            SortOrder = 2
                        },
                        new()
                        {
                            Slug = "brick-moulds",
                            Name = "Brick moulds",
                            Description = "Machined steel moulds for hydraulic brick machines, built to the exact brick and block dimensions you supply.",
                            Accessories = "Mould liners, spare mould sets",
                            ImageKey = "brick-moulds",
                            SortOrder = 3
                        }
                    }
                },
                new()
                {
                    Slug = "interlockings",
                    Title = "Interlockings",
                    Description = "Vibration tables and pan mixers for interlocking bricks and pavers.",
                    SortOrder = 2,
                    Machines = new List<Machine>
                    {
                        new()
                        {
                            Slug = "interlock-vibrator-table",
                            Name = "Interlock vibrator table",
                            Description = "Compacts concrete mix inside paver and interlock moulds with steady high-frequency vibration.",
                            Accessories = "Interlock moulds, vibrator motor",
                            ImageKey = "interlock-vibrator-table",
                            SortOrder = 1
                        },
                        new()
                        {
                            Slug = "pan-mixer",
                            Name = "Pan mixer",
                            Description = "Blends aggregate, cement, and colour pigment evenly so interlock batches stay consistent.",
                            Accessories = "Mixing blades, discharge gate",
                            ImageKey = "pan-mixer",
                            SortOrder = 2
                        }
                    }
                },
                new()
                {
                    Slug = "mud-brick-machine",
                    Title = "Mud brick machine",
                    Description = "Soil preparation and brick forming for mud and stabilised soil blocks.",
                    SortOrder = 3,
                    Machines = new List<Machine>
                    {
                        new()
                        {
                            Slug = "soil-sieving-machine",
                            Name = "Soil sieving machine",
                            Description = "Screens out stones and hard lumps from raw soil to prepare clean, fine material before pressing.",
                            Accessories = "Sieve meshes in multiple grades",
                            ImageKey = "soil-sieving-machine",
                            SortOrder = 1
                        },
                        new()
                        {
                            Slug = "mud-brick-machine",
                            Name = "Mud brick machine",
                            Description = "Forms mud and stabilised soil bricks quickly with uniform sizing and lower manual effort.",
                            Accessories = "Mud brick moulds",
                            ImageKey = "mud-brick-machine",
                            SortOrder = 2
                        }
                    }
                },
                new()
                {
                    Slug = "arbana-trolleys",
                    Title = "Arbana trolleys",
                    Description = "Heavy steel trolleys for hauling bricks, soil, and concrete across the site.",
                    SortOrder = 4,
                    Machines = new List<Machine>
                    {
                        new()
                        {
                            Slug = "arbana-trolley-two-wheels",
                            Name = "Arbana trolley, two wheels",
                            Description = "Deep steel tray on two pneumatic wheels, balanced for carrying heavier loads of bricks, soil, and concrete.",
                            Accessories = "Wheels, tyres, handles",
                            ImageKey = "arbana-trolley-two-wheels",
                            SortOrder = 1
                        },
                        new()
                        {
                            Slug = "arbana-trolley-single-wheel",
                            Name = "Arbana trolley, single wheel",
                            Description = "Compact single-wheel barrow built for easy turning in narrow curing yards and uneven ground.",
                            Accessories = "Wheel, tyre, handles",
                            ImageKey = "arbana-trolley-single-wheel",
                            SortOrder = 2
                        }
                    }
                }
            };

            db.MachineCategories.AddRange(categories);
        }
        else
        {
            var brickMoulds = await db.Machines
                .FirstOrDefaultAsync(m => m.Slug == "brick-moulds" && m.ImageKey == null, ct);
            if (brickMoulds is not null)
            {
                brickMoulds.ImageKey = "brick-moulds";
                brickMoulds.UpdatedAt = DateTime.UtcNow;
            }
        }

        var adminUsername = config["AdminSeed:Username"];
        var adminPassword = config["AdminSeed:Password"];
        if (!string.IsNullOrWhiteSpace(adminUsername) &&
            !string.IsNullOrWhiteSpace(adminPassword) &&
            !await db.AdminUsers.AnyAsync(u => u.Username == adminUsername, ct))
        {
            db.AdminUsers.Add(new AdminUser
            {
                Username = adminUsername.Trim(),
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(adminPassword),
                Role = "Admin",
                CreatedAt = DateTime.UtcNow
            });
        }

        await db.SaveChangesAsync(ct);
    }
}
