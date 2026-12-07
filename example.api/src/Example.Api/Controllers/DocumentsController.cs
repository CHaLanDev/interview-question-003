using Example.Api.Facades;
using Example.Api.Models;
using Example.Api.ViewModels;
using Microsoft.AspNetCore.Mvc;

namespace Example.Api.Controllers;

[ApiController]
[Route("api/documents")]
public class DocumentsController : ControllerBase
{
    private readonly IDocumentFacade _documentFacade;

    public DocumentsController(IDocumentFacade documentFacade)
    {
        _documentFacade = documentFacade;
    }

    [HttpGet]
    [ProducesResponseType<IReadOnlyList<DocumentViewModel>>(StatusCodes.Status200OK)]
    public async Task<IActionResult> List(CancellationToken ct)
    {
        return Ok(await _documentFacade.GetList(ct));
    }

    [HttpPost]
    [ProducesResponseType<DocumentViewModel>(StatusCodes.Status201Created)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> Create(CreateDocumentRequest request, CancellationToken ct)
    {
        var document = await _documentFacade.CreateAsync(request, ct);
        if (document is null)
        {
            ModelState.AddModelError(nameof(CreateDocumentRequest.ItemId), "Item does not exist or is inactive.");
            return ValidationProblem(ModelState);
        }

        return StatusCode(StatusCodes.Status201Created, document);
    }

    [HttpPost("approve")]
    [ProducesResponseType<IReadOnlyList<DocumentViewModel>>(StatusCodes.Status200OK)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status400BadRequest)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status409Conflict)]
    public async Task<IActionResult> Approve(DecisionRequest request, CancellationToken ct)
    {
        return await Action(request, Decision.Approve, ct);
    }

    [HttpPost("reject")]
    [ProducesResponseType<IReadOnlyList<DocumentViewModel>>(StatusCodes.Status200OK)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status400BadRequest)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status409Conflict)]
    public async Task<IActionResult> Reject(DecisionRequest request, CancellationToken ct)
    {
        return await Action(request, Decision.Reject, ct);
    }

    private async Task<IActionResult> Action(DecisionRequest request, Decision decision, CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(request.Reason))
        {
            ModelState.AddModelError(nameof(DecisionRequest.Reason), "Reason is required.");
            return ValidationProblem(ModelState);
        }

        var result = await _documentFacade.ActionAsync(request, decision, ct);

        return result switch
        {
            DecisionResult.Success success => Ok(success.Documents),
            DecisionResult.NotFound notFound => Problem(
                StatusCodes.Status404NotFound,
                "Documents not found.",
                $"Documents {string.Join(", ", notFound.Ids)} do not exist.",
                notFound.Ids),
            DecisionResult.Conflict conflict => Problem(
                StatusCodes.Status409Conflict,
                "Documents are no longer pending.",
                $"Documents {string.Join(", ", conflict.Ids)} were already approved or rejected. Refresh the list and try again.",
                conflict.Ids),
            _ => throw new InvalidOperationException("Unknown decision result."),
        };
    }

    private ObjectResult Problem(int status, string title, string detail, IReadOnlyList<int> ids)
    {
        var problem = ProblemDetailsFactory.CreateProblemDetails(HttpContext, status, title, detail: detail);
        problem.Extensions["ids"] = ids;
        return new ObjectResult(problem) { StatusCode = status };
    }
}
