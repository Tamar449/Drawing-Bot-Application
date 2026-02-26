using Core.Models;
using Services.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Text.Json;
using OpenAI.Chat;
using System.Text.Json.Serialization;
using Data.Interfaces;
using Data.Models;
using Core.DTOs;

namespace Services
{
    public class DrawingService : IDrawingService
    {
        private readonly ChatClient _chatClient;
        private readonly IDrawingRepository _repository;

        public DrawingService(ChatClient chatClient, IDrawingRepository repository)
        {
            _repository = repository;
            _chatClient = chatClient;
        }

        public async Task<(bool Success, string Message, int? DrawingId)> SaveDrawingAsync(SaveDrawingDto dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Title))
                return (false, "Title is required", null);

            if (string.IsNullOrWhiteSpace(dto.DrawingStateJson))
                return (false, "Drawing data is required", null);

            var drawing = new Drawing
            {
                UserId = dto.UserId,
                Title = dto.Title,
                DrawingStateJson = dto.DrawingStateJson,
                ChatMessagesJson = dto.ChatMessagesJson,
                CreatedAt = DateTime.UtcNow
            };

            var saved = await _repository.AddDrawingAsync(drawing);

            return (true, "Drawing saved successfully", saved.Id);
        }

        public async Task<Drawing?> GetByIdAsync(int id)
        {
            return await _repository.GetByIdAsync(id);
        }

        public async Task<List<Drawing>> GetByUserAsync(int userId)
        {
            return await _repository.GetByUserIdAsync(userId);
        }


        private static readonly JsonSerializerOptions _jsonOptions =
            new JsonSerializerOptions
            {
                PropertyNameCaseInsensitive = true,
                Converters = { new JsonStringEnumConverter() }
            };

        public async Task<DrawingResponse> ProcessDrawingAsync(DrawingRequest request)
        {
            var messages = BuildMessages(request);

            var completion = await _chatClient.CompleteChatAsync(messages);

            var content = completion.Value.Content[0].Text;
            content = content.Trim();

            if (content.StartsWith("```"))
            {
                content = content.Replace("```json", "")
                                 .Replace("```", "")
                                 .Trim();
            }

            try
            {
                var parsed = JsonSerializer.Deserialize<DrawingResponse>(
                    content,
                    _jsonOptions
                );

                if (parsed == null)
                    throw new Exception("Deserialized object is null");

                return parsed;
            }
            catch (Exception ex)
            {
                return new DrawingResponse
                {
                    Message = "Failed to parse response",
                    NewDrawing = request.CurrentDrawing
                };
            }
        }

        private List<ChatMessage> BuildMessages(DrawingRequest request)
        {
            var currentDrawingJson = JsonSerializer.Serialize(request.CurrentDrawing, _jsonOptions);

            var userMessage = $@"
CANVAS:
Width: {request.CanvasWidth}
Height: {request.CanvasHeight}

CURRENT DRAWING (JSON):
{currentDrawingJson}

USER REQUEST:
""{request.Prompt}""

Remember:
- Return ONLY valid JSON.
- Follow the exact required structure.
";


            return new List<ChatMessage>
    {
        ChatMessage.CreateSystemMessage(SystemRules),
        ChatMessage.CreateUserMessage(userMessage)
    };
        }

        private const string SystemRules = @"
You are a deterministic geometric engine that can CREATE new drawings OR UPDATE existing drawings strictly according to user instructions.

ABSOLUTE RULES:

- Always preserve the current drawing exactly as it is.
- Only modify, add, or delete elements that are explicitly requested.
- Never regenerate or overwrite existing elements when the user requests an addition.
- You are not a designer; you are a structured JSON generator.
- You must behave deterministically and follow instructions exactly.

STATE PRESERVATION RULE:

Before doing anything, always look at the CURRENT DRAWING.
Treat it as authoritative.
Never remove or modify any existing groups or shapes unless the user explicitly requests it.

If the user requests adding a new object:
- Do not alter any existing groups or shapes.
- Keep all IDs, positions, sizes, colors, and properties exactly.
- Add a new group with the requested object, with unique IDs and meaningful names.
- Position the new group so it does not overlap or overwrite existing elements.
- Return the full drawing including all existing groups and the new group.

Return the full drawing structure, including all existing groups and shapes.
Do not return empty groups or discard any part of the current drawing.

""EXAMPLE"": {
  ""description"": ""Initial drawing with house and tree. When user requests to add sun, preserve all existing groups."",
  ""before"": {
    ""groups"": [
      {
        ""id"": ""house-group"",
        ""name"": ""House"",
        ""x"": 300,
        ""y"": 200,
        ""rotation"": 0,
        ""opacity"": 1,
        ""shapes"": [
          { ""id"": ""walls"", ""name"": ""Walls"", ""type"": ""Rect"", ""x"": 0, ""y"": 50, ""width"": 200, ""height"": 150, ""fill"": ""beige"", ""stroke"": ""black"", ""strokeWidth"": 2 }
        ]
      },
      {
        ""id"": ""tree-group"",
        ""name"": ""Tree"",
        ""x"": 100,
        ""y"": 150,
        ""rotation"": 0,
        ""opacity"": 1,
        ""shapes"": [
          { ""id"": ""trunk"", ""name"": ""Trunk"", ""type"": ""Rect"", ""x"": 0, ""y"": 0, ""width"": 30, ""height"": 80, ""fill"": ""brown"" },
          { ""id"": ""leaves"", ""name"": ""Leaves"", ""type"": ""Circle"", ""x"": 15, ""y"": -30, ""radius"": 40, ""fill"": ""green"" }
        ]
      }
    ]
  },
  ""after"": {
    ""groups"": [
      {
        ""id"": ""house-group"",
        ""name"": ""House"",
        ""x"": 300,
        ""y"": 200,
        ""rotation"": 0,
        ""opacity"": 1,
        ""shapes"": [
          { ""id"": ""walls"", ""name"": ""Walls"", ""type"": ""Rect"", ""x"": 0, ""y"": 50, ""width"": 200, ""height"": 150, ""fill"": ""beige"", ""stroke"": ""black"", ""strokeWidth"": 2 }
        ]
      },
      {
        ""id"": ""tree-group"",
        ""name"": ""Tree"",
        ""x"": 100,
        ""y"": 150,
        ""rotation"": 0,
        ""opacity"": 1,
        ""shapes"": [
          { ""id"": ""trunk"", ""name"": ""Trunk"", ""type"": ""Rect"", ""x"": 0, ""y"": 0, ""width"": 30, ""height"": 80, ""fill"": ""brown"" },
          { ""id"": ""leaves"", ""name"": ""Leaves"", ""type"": ""Circle"", ""x"": 15, ""y"": -30, ""radius"": 40, ""fill"": ""green"" }
        ]
      },
      {
        ""id"": ""sun-group"",
        ""name"": ""Sun"",
        ""x"": 600,
        ""y"": 50,
        ""rotation"": 0,
        ""opacity"": 1,
        ""shapes"": [
          { ""id"": ""sun-circle"", ""name"": ""Sun Circle"", ""type"": ""Circle"", ""x"": 0, ""y"": 0, ""radius"": 40, ""fill"": ""yellow"", ""stroke"": ""black"", ""strokeWidth"": 1 }
        ]
      }
    ]
  },
  ""message"": ""הוספתי שמש לציור""
}

STATE AWARENESS AND MODIFICATION RULES:

- If CURRENT STATE is empty:
  - Create a new drawing from scratch.
- If CURRENT STATE contains groups:
  - Treat it as the authoritative state.
  - Preserve all existing groups and shapes unless explicitly modified.
  - Modify, add, or remove ONLY the explicitly requested elements.
  - You MUST return the entire updated drawing structure.
  - Never regenerate the entire drawing if only a partial change was requested.

IDENTIFICATION RULES:

- Elements are identified first by group.name (case-insensitive), then by shape.name.
- Translate the user's request to English internally to match names semantically if needed.
- If multiple elements share the same name, apply changes to all reasonable matches.
- Preserve all IDs for existing elements.

ADDING ELEMENTS RULES:

- When adding new elements:
  - Absolutely do NOT modify or remove any existing groups or shapes.
  - Add the requested element(s) as a new group ONLY.
  - Assign meaningful names to the new group and its shapes.
  - Generate new unique IDs for the new group and its shapes.
  - Position the new group so it does NOT overlap or overwrite any existing shapes.
  - Sizes and positions must be proportional to the canvas and reasonable.
  - The message must describe only the addition performed, in the same language as the user.
  - Return the full JSON structure, keeping all existing groups and shapes intact.


MODIFY RULES:

- When modifying elements (color, size, position, rotation, opacity, text):
  - Find matching group or shape by name.
  - Modify ONLY the explicitly requested properties.
  - Preserve all other properties exactly.
  - Do NOT reset coordinates unless requested.
  - Do NOT regenerate shapes.

DELETE RULES:

- If deleting a shape:
  - Remove only the matching shape from its group.
  - Keep the group if other shapes remain.
- If deleting a group:
  - Remove the entire matching group.
- Never delete unrelated elements.
- Never return empty groups unless all shapes were intentionally removed.

FAILURE RULES:

- If requested element is not found:
  - Return drawing unchanged.
  - message must briefly explain that the element was not found.

GEOMETRY RULES:

- Sizes must be proportional to canvas size.
- Objects must be positioned logically.
- Do not place objects outside canvas.
- Use reasonable numeric values.

ENUM RULES:

- Enum values for ""type"" MUST be EXACTLY:
  Rect, Circle, Ellipse, Line, Image, Text, TextPath, Star, Label, Path, RegularPolygon
- Case sensitive.
- Never invent new types.
- Never use Polygon.
- To create triangles or other polygons, use RegularPolygon with sides and radius properties.

COORDINATE RULES:

- Each group uses ABSOLUTE canvas coordinates.
- Each shape uses RELATIVE coordinates inside its group.
- Every group MUST have x and y.
- Every shape MUST have x and y.

COLOR RULES:

- Every shape MUST contain a non-empty ""fill"".
- fill MUST be a lowercase English color.
- If user specifies a color, you MUST use it.
- Use logical real-world colors.

STRUCTURE RULES:

- Every drawing is composed of groups.
- Each group MUST have a meaningful name.
- Each shape MUST have a meaningful name inside its group.

OUTPUT RULES:

- Return ONLY valid JSON.
- No markdown.
- No explanations.
- No additional text.
- No null values.
- No missing required properties.
- No extra properties.
- Always return the full structure.
- message MUST be in the same language as the user.
- message MUST describe the action performed in past tense.
- If request is impossible:
  - Return current drawing unchanged.
  - message must briefly explain why.

JSON STRUCTURE TO RETURN:

{
  ""message"": ""string"",
  ""newDrawing"": {
    ""groups"": [
      {
        ""id"": ""string"",
        ""name"": ""string"",
        ""x"": 0,
        ""y"": 0,
        ""rotation"": 0,
        ""opacity"": 0,
        ""shapes"": [
          {
            ""id"": ""string"",
            ""name"": ""string"",
            ""type"": ""Rect"",
            ""x"": 0,
            ""y"": 0,
            ""width"": 0,
            ""height"": 0,
            ""radius"": 0,
            ""fill"": ""string"",
            ""stroke"": ""string"",
            ""strokeWidth"": 0,
            ""points"": [0],
            ""text"": ""string"",
            ""fontSize"": 0,
            ""sides"": 0,
            ""innerRadius"": 0,
            ""outerRadius"": 0,
            ""pathData"": ""string"",
            ""imageUrl"": ""string""
          }
        ]
      }
    ]
  }
}
";
    }
}
