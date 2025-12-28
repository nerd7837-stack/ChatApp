using Microsoft.AspNetCore.Mvc;
using UserService.Domain.Entities;

using UserService.API.DTOs;


namespace UserService.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IUserService _userService;

        public AuthController(IUserService userService)
        {
            _userService = userService;
        }

        [HttpPost("signup")]
        public async Task<IActionResult> Signup([FromBody] RegisterDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var user = new User
            {
                DisplayName = dto.DisplayName,
                Email = dto.Email,
                DateOfBirth = dto.DateOfBirth,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password)
            };

            await _userService.RegisterUser(user);

            return Ok("User registered successfully");
        }


        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var isValid = await _userService.ValidateUser(dto.Email, dto.Password);

            if (!isValid)
                return Unauthorized("Invalid email or password");

            return Ok("Login successful");
        }

    }
}
