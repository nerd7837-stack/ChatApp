using System.ComponentModel.DataAnnotations;

namespace UserService.API.DTOs;

public class LoginDto
{
    [Required]
    [EmailAddress]
    public string Email { get; set; }

    [Required]
    [StringLength(16, MinimumLength = 8)]
    public string Password { get; set; }
}
