using Example.Api.Models;

namespace Example.Api.ViewModels;

public record ItemViewModel(int Id, string Code, string Name, string Unit, bool IsActive)
{
    public static ItemViewModel From(Item item) =>
        new(item.Id, item.Code, item.Name, item.Unit, item.IsActive);
}
