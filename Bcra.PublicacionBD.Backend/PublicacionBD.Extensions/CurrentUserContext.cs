using System.Threading;

namespace publicacionBD.Extensions;

public static class CurrentUserContext
{
    private static AsyncLocal<string?> _currentUserId = new AsyncLocal<string?>();

    public static string? CurrentUserId
    {
        get => _currentUserId.Value;
        set => _currentUserId.Value = value;
    }
}
