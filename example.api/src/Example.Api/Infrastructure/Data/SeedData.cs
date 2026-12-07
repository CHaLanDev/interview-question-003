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

    public static object[] Items { get; } =
    [
        new { Id = 1, Code = "OFF-001", Name = "กระดาษถ่ายเอกสาร A4 80 แกรม", Unit = "รีม", IsActive = true },
        new { Id = 2, Code = "OFF-002", Name = "ปากกาลูกลื่นสีน้ำเงิน", Unit = "กล่อง", IsActive = true },
        new { Id = 3, Code = "OFF-003", Name = "แฟ้มเอกสารสันกว้าง 3 นิ้ว", Unit = "แฟ้ม", IsActive = true },
        new { Id = 4, Code = "OFF-004", Name = "หมึกพิมพ์เลเซอร์สีดำ", Unit = "ตลับ", IsActive = true },
        new { Id = 5, Code = "OFF-005", Name = "กระดาษโน้ตกาว 3x3 นิ้ว", Unit = "แพ็ค", IsActive = true },
        new { Id = 6, Code = "OFF-006", Name = "เครื่องเย็บกระดาษ", Unit = "เครื่อง", IsActive = true },
        new { Id = 7, Code = "OFF-007", Name = "ลวดเย็บกระดาษ เบอร์ 10", Unit = "กล่อง", IsActive = true },
        new { Id = 8, Code = "OFF-008", Name = "เก้าอี้สำนักงาน", Unit = "ตัว", IsActive = true },
        new { Id = 9, Code = "OFF-009", Name = "โต๊ะทำงาน", Unit = "ตัว", IsActive = true },
        new { Id = 10, Code = "OFF-010", Name = "จอคอมพิวเตอร์ 24 นิ้ว", Unit = "เครื่อง", IsActive = true },
    ];
}
