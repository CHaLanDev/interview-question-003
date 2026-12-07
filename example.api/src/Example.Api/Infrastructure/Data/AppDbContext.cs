using Example.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace Example.Api.Infrastructure.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<Document> Documents => Set<Document>();
    public DbSet<Item> Items => Set<Item>();
    public DbSet<DocumentApproval> DocumentApprovals => Set<DocumentApproval>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(AppDbContext).Assembly);
    }
}
