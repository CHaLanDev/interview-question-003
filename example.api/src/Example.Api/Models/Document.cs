namespace Example.Api.Models;

public class Document
{
    public const int TitleMaxLength = 200;
    public const int ReasonMaxLength = 500;

    private readonly List<DocumentApproval> _approvals = [];

    private Document() { }

    public Document(Item item, DateTimeOffset createdAt)
    {
        if (!item.IsActive)
        {
            throw new InvalidOperationException($"Item {item.Code} is inactive.");
        }

        ItemId = item.Id;
        Title = item.Name;
        CreatedAt = createdAt;
    }

    public int Id { get; private set; }
    public string DocumentNumber => $"DOC-{Id:D5}";
    public int? ItemId { get; private set; }
    public string Title { get; private set; } = string.Empty;

    public string? Reason { get; private set; }

    public DocumentStatus Status { get; private set; } = DocumentStatus.Pending;
    public DateTimeOffset CreatedAt { get; private set; }
    public DateTimeOffset? DecidedAt { get; private set; }

    public uint Version { get; private set; }

    public IReadOnlyCollection<DocumentApproval> Approvals => _approvals;

    public bool CanDecide => Status == DocumentStatus.Pending;

    public void Approve(string reason, DateTimeOffset now) => Decide(DocumentStatus.Approved, reason, now);

    public void Reject(string reason, DateTimeOffset now) => Decide(DocumentStatus.Rejected, reason, now);

    private void Decide(DocumentStatus decision, string reason, DateTimeOffset now)
    {
        if (!CanDecide)
        {
            throw new InvalidOperationException($"Document {Id} is already {Status}.");
        }

        ArgumentException.ThrowIfNullOrWhiteSpace(reason);
        var trimmed = reason.Trim();
        if (trimmed.Length > ReasonMaxLength)
        {
            throw new ArgumentException($"Reason must be at most {ReasonMaxLength} characters.", nameof(reason));
        }

        Status = decision;
        Reason = trimmed;
        DecidedAt = now;
        _approvals.Add(new DocumentApproval(decision, trimmed, now));
    }
}
