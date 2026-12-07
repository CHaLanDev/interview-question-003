namespace Example.Api.Models;

public class DocumentApproval
{
    private DocumentApproval() { }

    internal DocumentApproval(DocumentStatus decision, string reason, DateTimeOffset decidedAt)
    {
        Decision = decision;
        Reason = reason;
        DecidedAt = decidedAt;
    }

    public int Id { get; private set; }
    public int DocumentId { get; private set; }
    public DocumentStatus Decision { get; private set; }
    public string Reason { get; private set; } = string.Empty;
    public DateTimeOffset DecidedAt { get; private set; }
}
