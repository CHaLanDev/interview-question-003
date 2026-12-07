using Example.Api.Models;

namespace Example.Api.Infrastructure.Data;

internal static class SeedData
{
    private static readonly DateTimeOffset Created = new(2026, 12, 1, 9, 0, 0, TimeSpan.Zero);
    private static readonly DateTimeOffset Decided = new(2026, 12, 2, 10, 0, 0, TimeSpan.Zero);

    private static readonly Dictionary<int, (DocumentStatus Status, string Reason)> Decisions = new()
    {
        [2] = (DocumentStatus.Approved, "เอกสารครบถ้วน"),
        [3] = (DocumentStatus.Rejected, "ข้อมูลไม่ครบถ้วน"),
        [5] = (DocumentStatus.Approved, "ผ่านการตรวจสอบ"),
        [6] = (DocumentStatus.Rejected, "งบประมาณไม่เพียงพอ"),
    };

    public static object[] Documents { get; } = Enumerable.Range(1, 10)
        .Select(id => Decisions.TryGetValue(id, out var d)
            ? new { Id = id, Title = $"รายการที่ {id}", Reason = (string?)d.Reason, d.Status, CreatedAt = Created, DecidedAt = (DateTimeOffset?)Decided }
            : new { Id = id, Title = $"รายการที่ {id}", Reason = (string?)null, Status = DocumentStatus.Pending, CreatedAt = Created, DecidedAt = (DateTimeOffset?)null })
        .ToArray<object>();

    public static object[] Approvals { get; } = Decisions
        .Select((pair, index) => new
        {
            Id = index + 1,
            DocumentId = pair.Key,
            Decision = pair.Value.Status,
            pair.Value.Reason,
            DecidedAt = Decided,
        })
        .ToArray<object>();
}
