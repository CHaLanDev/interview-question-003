using Example.Api.Models;
using Example.Api.Services;
using Example.Api.ViewModels;

namespace Example.Api.Facades;


public interface IDocumentFacade
{
    Task<IReadOnlyList<DocumentViewModel>> GetList(CancellationToken ct);
    Task<DocumentViewModel?> CreateAsync(CreateDocumentRequest request, CancellationToken ct);
    Task<DecisionResult> ActionAsync(DecisionRequest request, Decision decision, CancellationToken ct);
}

public class DocumentFacade : IDocumentFacade
{
    private readonly IDocumentService _documentService;

    public DocumentFacade(IDocumentService documentService)
    {
        _documentService = documentService;
    }

    public async Task<IReadOnlyList<DocumentViewModel>> GetList(CancellationToken ct)
    {
        var documents = await _documentService.GetAllAsync(ct);
        return documents.Select(DocumentViewModel.From).ToList();
    }

    public async Task<DocumentViewModel?> CreateAsync(CreateDocumentRequest request, CancellationToken ct)
    {
        var document = await _documentService.CreateAsync(request.ItemId, ct);
        return document is null ? null : DocumentViewModel.From(document);
    }

    public async Task<DecisionResult> ActionAsync(DecisionRequest request, Decision decision, CancellationToken ct)
    {
        var outcome = await _documentService.ActionAsync(request.Ids, decision, request.Reason, ct);

        return outcome switch
        {
            DecisionOutcome.Decided d => new DecisionResult.Success(d.Documents.Select(DocumentViewModel.From).ToList()),
            DecisionOutcome.NotFound nf => new DecisionResult.NotFound(nf.Ids),
            DecisionOutcome.NotPending np => new DecisionResult.Conflict(np.Ids),
            _ => throw new InvalidOperationException($"Unhandled outcome {outcome.GetType().Name}."),
        };
    }
}
