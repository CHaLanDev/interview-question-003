using System.ComponentModel.DataAnnotations;
using Example.Api.Models;

namespace Example.Api.ViewModels;

public record SaveItemRequest
{
    [Required(AllowEmptyStrings = false), MaxLength(Item.CodeMaxLength)]
    public string Code { get; init; } = string.Empty;

    [Required(AllowEmptyStrings = false), MaxLength(Item.NameMaxLength)]
    public string Name { get; init; } = string.Empty;

    [Required(AllowEmptyStrings = false), MaxLength(Item.UnitMaxLength)]
    public string Unit { get; init; } = string.Empty;

    public bool IsActive { get; init; } = true;
}
