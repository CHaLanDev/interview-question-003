using Example.Api.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Example.Api.Infrastructure.Data.Configurations;

public class ItemConfiguration : IEntityTypeConfiguration<Item>
{
    public void Configure(EntityTypeBuilder<Item> builder)
    {
        builder.ToTable("Items");
        builder.Property(i => i.Id).HasIdentityOptions(startValue: 11);
        builder.Property(i => i.Code).HasMaxLength(Item.CodeMaxLength).IsRequired();
        builder.Property(i => i.Name).HasMaxLength(Item.NameMaxLength).IsRequired();
        builder.Property(i => i.Unit).HasMaxLength(Item.UnitMaxLength).IsRequired();
        builder.HasIndex(i => i.Code).IsUnique();

        builder.HasData(SeedData.Items);
    }
}
