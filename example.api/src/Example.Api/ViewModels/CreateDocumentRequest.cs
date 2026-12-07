using System.ComponentModel.DataAnnotations;

namespace Example.Api.ViewModels;

public record CreateDocumentRequest
{
    [Range(1, int.MaxValue)]
    public int ItemId { get; init; }
}
