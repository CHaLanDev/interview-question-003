using Example.Api.Infrastructure.Data;
using Example.Api.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Example.Api.Infrastructure.Data.Configurations;

public class DocumentConfiguration : IEntityTypeConfiguration<Document>
{
    public void Configure(EntityTypeBuilder<Document> builder)
    {
        builder.ToTable("Documents");
        builder.Property(d => d.Id).HasIdentityOptions(startValue: 11);
        builder.Property(d => d.Title).HasMaxLength(Document.TitleMaxLength).IsRequired();
        builder.Property(d => d.Reason).HasMaxLength(Document.ReasonMaxLength);
        builder.Property(d => d.Status).HasConversion<string>().HasMaxLength(20);
        builder.Property(d => d.Version).IsRowVersion();
        builder.HasIndex(d => d.Status);

        builder.HasOne<Item>().WithMany().HasForeignKey(d => d.ItemId).OnDelete(DeleteBehavior.Restrict);
        builder.HasMany(d => d.Approvals).WithOne().HasForeignKey(a => a.DocumentId).OnDelete(DeleteBehavior.Cascade);
        builder.Navigation(d => d.Approvals).UsePropertyAccessMode(PropertyAccessMode.Field);

        builder.HasData(SeedData.Documents);
    }
}

public class DocumentApprovalConfiguration : IEntityTypeConfiguration<DocumentApproval>
{
    public void Configure(EntityTypeBuilder<DocumentApproval> builder)
    {
        builder.ToTable("DocumentApprovals");
        builder.Property(a => a.Id).HasIdentityOptions(startValue: 1000);
        builder.Property(a => a.Decision).HasConversion<string>().HasMaxLength(20);
        builder.Property(a => a.Reason).HasMaxLength(Document.ReasonMaxLength).IsRequired();

        builder.HasData(SeedData.Approvals);
    }
}
