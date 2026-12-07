namespace Example.Api.Models;

public abstract record ItemOutcome
{
    public sealed record Saved(Item Item) : ItemOutcome;

    public sealed record NotFound : ItemOutcome;

    public sealed record DuplicateCode(string Code) : ItemOutcome;
}
