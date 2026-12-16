using System.ComponentModel.DataAnnotations;

namespace PraiseEngineering.Api.Dtos;

public class LoginRequest
{
    [Required, MaxLength(100)]
    public string Username { get; set; } = string.Empty;

    [Required]
    public string Password { get; set; } = string.Empty;
}

public record LoginResponse(string Token, DateTime ExpiresAtUtc, string Username, string Role);
