using Core.DTOs;
using Core.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Services.Interfaces;

namespace Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DrawingController : ControllerBase
    {
        private readonly IDrawingService _service;

        public DrawingController(IDrawingService service)
        {
            _service = service;
        }

        [HttpPost]
        public async Task<ActionResult> SaveDrawing(SaveDrawingDto dto)
        {
            var result = await _service.SaveDrawingAsync(dto);

            if (!result.Success)
                return BadRequest(result.Message);

            return Ok(new
            {
                message = result.Message,
                drawingId = result.DrawingId
            });
        }

        [HttpGet("{id}")]
        public async Task<ActionResult> GetDrawingById(int id)
        {
            var drawing = await _service.GetByIdAsync(id);

            if (drawing == null)
                return NotFound("Drawing not found");

            return Ok(drawing);
        }

        [HttpGet("user/{userId}")]
        public async Task<ActionResult> GetDrawingsByUser(int userId)
        {
            var drawings = await _service.GetByUserAsync(userId);

            return Ok(drawings);
        }

        [HttpPost("process")]
        public async Task<ActionResult<DrawingResponse>> ProcessDrawing([FromBody] DrawingRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Prompt))
            {
                return BadRequest("Prompt is required.");
            }

            var response = await _service.ProcessDrawingAsync(request);
            return Ok(response);
        }
    }

}
