using Example.Api.Models;

namespace Example.Api.ViewModels;

public record DocumentViewModel(int Id, string Title, string? Reason, DocumentStatus Status, DateTimeOffset? DecidedAt)
{
    public static DocumentViewModel From(Document document) =>
        new(document.Id, document.Title, document.Reason, document.Status, document.DecidedAt);
}
