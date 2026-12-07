namespace Example.Api.Models;

public class Item
{
    public const int CodeMaxLength = 20;
    public const int NameMaxLength = Document.TitleMaxLength;
    public const int UnitMaxLength = 50;

    private Item() { }

    public Item(string code, string name, string unit, bool isActive)
    {
        Update(code, name, unit, isActive);
    }

    public int Id { get; private set; }
    public string Code { get; private set; } = string.Empty;
    public string Name { get; private set; } = string.Empty;
    public string Unit { get; private set; } = string.Empty;
    public bool IsActive { get; private set; }

    public void Update(string code, string name, string unit, bool isActive)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(code);
        ArgumentException.ThrowIfNullOrWhiteSpace(name);
        ArgumentException.ThrowIfNullOrWhiteSpace(unit);

        Code = NormalizeCode(code);
        Name = name.Trim();
        Unit = unit.Trim();
        IsActive = isActive;
    }

    public static string NormalizeCode(string code) => code.Trim().ToUpperInvariant();
}
