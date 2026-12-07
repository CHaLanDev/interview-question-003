namespace Example.Api.ViewModels;

public abstract record ItemResult
{
    public sealed record Success(ItemViewModel Item) : ItemResult;

    public sealed record NotFound : ItemResult;

    public sealed record DuplicateCode(string Code) : ItemResult;
}
