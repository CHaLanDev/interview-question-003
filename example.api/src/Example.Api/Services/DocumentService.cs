using Example.Api.Infrastructure.Data;
using Example.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace Example.Api.Services;

public interface IDocumentService
{
    Task<IReadOnlyList<Document>> GetAllAsync(CancellationToken ct);
    Task<Document?> CreateAsync(int itemId, CancellationToken ct);
    Task<DecisionOutcome> ActionAsync(IReadOnlyCollection<int> ids, Decision decision, string reason, CancellationToken ct);
}

public class DocumentService(AppDbContext db, TimeProvider clock) : IDocumentService
{
    public async Task<IReadOnlyList<Document>> GetAllAsync(CancellationToken ct) =>
        await db.Documents
            .AsNoTracking()
            .OrderByDescending(d => d.Id)
            .ToListAsync(ct);

    public async Task<Document?> CreateAsync(int itemId, CancellationToken ct)
    {
        var item = await db.Items.AsNoTracking().SingleOrDefaultAsync(i => i.Id == itemId && i.IsActive, ct);
        if (item is null)
        {
            return null;
        }

        var document = new Document(item, clock.GetUtcNow());
        db.Documents.Add(document);
        await db.SaveChangesAsync(ct);
        return document;
    }

    public async Task<DecisionOutcome> ActionAsync(IReadOnlyCollection<int> ids, Decision decision, string reason, CancellationToken ct)
    {
        var distinctIds = ids.Distinct().ToArray();
        var documents = await db.Documents
            .Where(d => distinctIds.Contains(d.Id))
            .OrderBy(d => d.Id)
            .ToListAsync(ct);

        var missing = distinctIds.Except(documents.Select(d => d.Id)).Order().ToArray();
        if (missing.Length > 0)
        {
            return new DecisionOutcome.NotFound(missing);
        }

        var notPending = documents.Where(d => !d.CanDecide).Select(d => d.Id).ToArray();
        if (notPending.Length > 0)
        {
            return new DecisionOutcome.NotPending(notPending);
        }

        var now = clock.GetUtcNow();
        foreach (var document in documents)
        {
            if (decision == Decision.Approve)
            {
                document.Approve(reason, now);
            }
            else
            {
                document.Reject(reason, now);
            }
        }

        try
        {
            await db.SaveChangesAsync(ct);
        }
        catch (DbUpdateConcurrencyException ex)
        {
            var changed = ex.Entries
                .Select(e => e.Entity)
                .OfType<Document>()
                .Select(d => d.Id)
                .Order()
                .ToArray();
            return new DecisionOutcome.NotPending(changed);
        }

        return new DecisionOutcome.Decided(documents);
    }
}
