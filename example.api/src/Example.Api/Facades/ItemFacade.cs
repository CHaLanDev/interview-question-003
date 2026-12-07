using Example.Api.Models;
using Example.Api.Services;
using Example.Api.ViewModels;

namespace Example.Api.Facades;

public interface IItemFacade
{
    Task<IReadOnlyList<ItemViewModel>> GetList(bool activeOnly, CancellationToken ct);
    Task<ItemResult> CreateAsync(SaveItemRequest request, CancellationToken ct);
    Task<ItemResult> UpdateAsync(int id, SaveItemRequest request, CancellationToken ct);
}

public class ItemFacade : IItemFacade
{
    private readonly IItemService _itemService;

    public ItemFacade(IItemService itemService)
    {
        _itemService = itemService;
    }

    public async Task<IReadOnlyList<ItemViewModel>> GetList(bool activeOnly, CancellationToken ct)
    {
        var items = await _itemService.GetAllAsync(activeOnly, ct);
        return items.Select(ItemViewModel.From).ToList();
    }

    public async Task<ItemResult> CreateAsync(SaveItemRequest request, CancellationToken ct)
    {
        var outcome = await _itemService.CreateAsync(request.Code, request.Name, request.Unit, request.IsActive, ct);
        return ToResult(outcome);
    }

    public async Task<ItemResult> UpdateAsync(int id, SaveItemRequest request, CancellationToken ct)
    {
        var outcome = await _itemService.UpdateAsync(id, request.Code, request.Name, request.Unit, request.IsActive, ct);
        return ToResult(outcome);
    }

    private static ItemResult ToResult(ItemOutcome outcome) => outcome switch
    {
        ItemOutcome.Saved saved => new ItemResult.Success(ItemViewModel.From(saved.Item)),
        ItemOutcome.NotFound => new ItemResult.NotFound(),
        ItemOutcome.DuplicateCode duplicate => new ItemResult.DuplicateCode(duplicate.Code),
        _ => throw new InvalidOperationException($"Unhandled outcome {outcome.GetType().Name}."),
    };
}
