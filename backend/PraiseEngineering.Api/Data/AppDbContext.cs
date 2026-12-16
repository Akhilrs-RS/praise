using Microsoft.EntityFrameworkCore;
using PraiseEngineering.Api.Models;

namespace PraiseEngineering.Api.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<MachineCategory> MachineCategories => Set<MachineCategory>();
    public DbSet<Machine> Machines => Set<Machine>();
    public DbSet<MachineSpec> MachineSpecs => Set<MachineSpec>();
    public DbSet<Enquiry> Enquiries => Set<Enquiry>();
    public DbSet<SiteSetting> SiteSettings => Set<SiteSetting>();
    public DbSet<AdminUser> AdminUsers => Set<AdminUser>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<MachineCategory>(entity =>
        {
            entity.ToTable("machine_categories");
            entity.HasKey(x => x.Id);
            entity.Property(x => x.Slug).HasMaxLength(100).IsRequired();
            entity.Property(x => x.Title).HasMaxLength(160).IsRequired();
            entity.Property(x => x.Description).HasMaxLength(500).IsRequired();
            entity.HasIndex(x => x.Slug).IsUnique();
        });

        modelBuilder.Entity<Machine>(entity =>
        {
            entity.ToTable("machines");
            entity.HasKey(x => x.Id);
            entity.Property(x => x.Slug).HasMaxLength(120).IsRequired();
            entity.Property(x => x.Name).HasMaxLength(160).IsRequired();
            entity.Property(x => x.Description).HasMaxLength(1000).IsRequired();
            entity.Property(x => x.Accessories).HasMaxLength(500).IsRequired();
            entity.Property(x => x.ImageKey).HasMaxLength(120);
            entity.HasIndex(x => x.Slug).IsUnique();

            entity.HasOne(x => x.Category)
                .WithMany(c => c.Machines)
                .HasForeignKey(x => x.CategoryId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<MachineSpec>(entity =>
        {
            entity.ToTable("machine_specs");
            entity.HasKey(x => x.Id);
            entity.Property(x => x.Label).HasMaxLength(120).IsRequired();
            entity.Property(x => x.Value).HasMaxLength(250).IsRequired();

            entity.HasOne(x => x.Machine)
                .WithMany(m => m.Specs)
                .HasForeignKey(x => x.MachineId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<Enquiry>(entity =>
        {
            entity.ToTable("enquiries");
            entity.HasKey(x => x.Id);
            entity.Property(x => x.Name).HasMaxLength(160).IsRequired();
            entity.Property(x => x.Phone).HasMaxLength(40).IsRequired();
            entity.Property(x => x.Email).HasMaxLength(180);
            entity.Property(x => x.MachineName).HasMaxLength(180).IsRequired();
            entity.Property(x => x.Message).HasMaxLength(2000);
            entity.Property(x => x.Status).HasMaxLength(32).IsRequired();
            entity.Property(x => x.Notes).HasMaxLength(1000);
            entity.HasIndex(x => x.Status);
            entity.HasIndex(x => x.CreatedAt);

            entity.HasOne(x => x.Machine)
                .WithMany(m => m.Enquiries)
                .HasForeignKey(x => x.MachineId)
                .OnDelete(DeleteBehavior.SetNull);
        });

        modelBuilder.Entity<SiteSetting>(entity =>
        {
            entity.ToTable("site_settings");
            entity.HasKey(x => x.Id);
            entity.Property(x => x.WhatsAppNumber).HasMaxLength(32).IsRequired();
            entity.Property(x => x.PhoneDisplay).HasMaxLength(64).IsRequired();
            entity.Property(x => x.Email).HasMaxLength(180).IsRequired();
            entity.Property(x => x.WorkshopAddress).HasMaxLength(400).IsRequired();
            entity.Property(x => x.FactoryAddress).HasMaxLength(400).IsRequired();
            entity.Property(x => x.WorkingHours).HasMaxLength(160).IsRequired();
            entity.Property(x => x.Region).HasMaxLength(160).IsRequired();
            entity.Property(x => x.MapsUrl).HasMaxLength(500).IsRequired();
        });

        modelBuilder.Entity<AdminUser>(entity =>
        {
            entity.ToTable("admin_users");
            entity.HasKey(x => x.Id);
            entity.Property(x => x.Username).HasMaxLength(100).IsRequired();
            entity.Property(x => x.PasswordHash).HasMaxLength(200).IsRequired();
            entity.Property(x => x.Role).HasMaxLength(40).IsRequired();
            entity.HasIndex(x => x.Username).IsUnique();
        });
    }
}
