using Example.Api.Infrastructure.Data;
using Example.Api.Models;
using Microsoft.EntityFrameworkCore;
using Npgsql;

namespace Example.Api.Services;

public interface IItemService
{
    Task<IReadOnlyList<Item>> GetAllAsync(bool activeOnly, CancellationToken ct);
    Task<ItemOutcome> CreateAsync(string code, string name, string unit, bool isActive, CancellationToken ct);
    Task<ItemOutcome> UpdateAsync(int id, string code, string name, string unit, bool isActive, CancellationToken ct);
}

public class ItemService(AppDbContext db) : IItemService
{
    public async Task<IReadOnlyList<Item>> GetAllAsync(bool activeOnly, CancellationToken ct) =>
        await db.Items
            .AsNoTracking()
            .Where(i => !activeOnly || i.IsActive)
            .OrderBy(i => i.Code)
            .ToListAsync(ct);

    public async Task<ItemOutcome> CreateAsync(string code, string name, string unit, bool isActive, CancellationToken ct)
    {
        var item = new Item(code, name, unit, isActive);
        db.Items.Add(item);
        return await SaveAsync(item, ct);
    }

    public async Task<ItemOutcome> UpdateAsync(int id, string code, string name, string unit, bool isActive, CancellationToken ct)
    {
        var item = await db.Items.SingleOrDefaultAsync(i => i.Id == id, ct);
        if (item is null)
        {
            return new ItemOutcome.NotFound();
        }

        item.Update(code, name, unit, isActive);
        return await SaveAsync(item, ct);
    }

    private async Task<ItemOutcome> SaveAsync(Item item, CancellationToken ct)
    {
        try
        {
            await db.SaveChangesAsync(ct);
            return new ItemOutcome.Saved(item);
        }
        catch (DbUpdateException ex) when (ex.InnerException is PostgresException { SqlState: PostgresErrorCodes.UniqueViolation })
        {
            return new ItemOutcome.DuplicateCode(item.Code);
        }
    }
}
