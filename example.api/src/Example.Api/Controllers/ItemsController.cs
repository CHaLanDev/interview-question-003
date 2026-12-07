using Example.Api.Facades;
using Example.Api.ViewModels;
using Microsoft.AspNetCore.Mvc;

namespace Example.Api.Controllers;

[ApiController]
[Route("api/items")]
public class ItemsController : ControllerBase
{
    private readonly IItemFacade _itemFacade;

    public ItemsController(IItemFacade itemFacade)
    {
        _itemFacade = itemFacade;
    }

    [HttpGet]
    [ProducesResponseType<IReadOnlyList<ItemViewModel>>(StatusCodes.Status200OK)]
    public async Task<IActionResult> List(CancellationToken ct, [FromQuery] bool activeOnly = false)
    {
        return Ok(await _itemFacade.GetList(activeOnly, ct));
    }

    [HttpPost]
    [ProducesResponseType<ItemViewModel>(StatusCodes.Status201Created)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status400BadRequest)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status409Conflict)]
    public async Task<IActionResult> Create(SaveItemRequest request, CancellationToken ct)
    {
        var result = await _itemFacade.CreateAsync(request, ct);
        return ToResponse(result, StatusCodes.Status201Created);
    }

    [HttpPut("{id:int}")]
    [ProducesResponseType<ItemViewModel>(StatusCodes.Status200OK)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status400BadRequest)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status409Conflict)]
    public async Task<IActionResult> Update(int id, SaveItemRequest request, CancellationToken ct)
    {
        var result = await _itemFacade.UpdateAsync(id, request, ct);
        return ToResponse(result, StatusCodes.Status200OK);
    }

    private IActionResult ToResponse(ItemResult result, int successStatus)
    {
        return result switch
        {
            ItemResult.Success success => StatusCode(successStatus, success.Item),
            ItemResult.NotFound => Problem(
                statusCode: StatusCodes.Status404NotFound,
                title: "Item not found."),
            ItemResult.DuplicateCode duplicate => Problem(
                statusCode: StatusCodes.Status409Conflict,
                title: "Item code already exists.",
                detail: $"Item code {duplicate.Code} is already in use."),
            _ => throw new InvalidOperationException("Unknown item result."),
        };
    }
}
