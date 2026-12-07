using System.ComponentModel.DataAnnotations;
using Example.Api.Models;

namespace Example.Api.ViewModels;

public record DecisionRequest
{
    public const int MaxDocuments = 100;

    [Required, MinLength(1), MaxLength(MaxDocuments)]
    public int[] Ids { get; init; } = [];

    [Required(AllowEmptyStrings = false), MaxLength(Document.ReasonMaxLength)]
    public string Reason { get; init; } = string.Empty;
}
