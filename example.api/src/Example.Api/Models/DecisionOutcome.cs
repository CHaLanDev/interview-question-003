namespace Example.Api.Models;

public abstract record DecisionOutcome
{
    public sealed record Decided(IReadOnlyList<Document> Documents) : DecisionOutcome;

    public sealed record NotFound(IReadOnlyList<int> Ids) : DecisionOutcome;

    public sealed record NotPending(IReadOnlyList<int> Ids) : DecisionOutcome;
}
