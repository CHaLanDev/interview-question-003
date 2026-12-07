namespace Example.Api.ViewModels;

public abstract record DecisionResult
{
    public sealed record Success(IReadOnlyList<DocumentViewModel> Documents) : DecisionResult;

    public sealed record NotFound(IReadOnlyList<int> Ids) : DecisionResult;

    public sealed record Conflict(IReadOnlyList<int> Ids) : DecisionResult;
}
