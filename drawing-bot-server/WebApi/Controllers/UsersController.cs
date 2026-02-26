using Core.DTOs;
using Microsoft.AspNetCore.Mvc;
using Services.Interfaces;
using Data.Models;
using System.Threading.Tasks;

namespace Api.Controllers
{
    [ApiController]
    [Route("api/users")]
    public class UsersController : ControllerBase
    {
        private readonly IUserService _service;

        public UsersController(IUserService service)
        {
            _service = service;
        }

        [HttpPost("register")]
        public async Task<ActionResult<User>> Register(RegisterDto dto)
        {
            var (user, error) = await _service.RegisterAsync(dto.Username, dto.Email);

            if (error != null)
                return BadRequest(new { message = error });

            return CreatedAtAction(nameof(Register), new { id = user!.Id }, user);
        }

        [HttpPost("login")]
        public async Task<ActionResult<User>> Login(LoginDto dto)
        {
            var (user, error) = await _service.LoginAsync(dto.Email);

            if (error != null)
                return NotFound(new { message = error });

            return Ok(user);
        }
    }
}