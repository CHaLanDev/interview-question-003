using Example.Api.Models;

namespace Example.Api.ViewModels;

public record DocumentViewModel(
    int Id,
    string DocumentNumber,
    string Title,
    string? Reason,
    DocumentStatus Status,
    DateTimeOffset CreatedAt,
    DateTimeOffset? DecidedAt,
    string RequestedBy)
{
    private const string DefaultRequester = "Procurement01";

    public static DocumentViewModel From(Document document) =>
        new(
            document.Id,
            document.DocumentNumber,
            document.Title,
            document.Reason,
            document.Status,
            document.CreatedAt,
            document.DecidedAt,
            DefaultRequester);
}
