using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Core.DTOs;
using Core.Models;
using Data.Models;

namespace Services.Interfaces
{
    public interface IDrawingService
    {
        Task<DrawingResponse> ProcessDrawingAsync(DrawingRequest request);
        Task<(bool Success, string Message, int? DrawingId)> SaveDrawingAsync(SaveDrawingDto dto);

        Task<Drawing?> GetByIdAsync(int id);

        Task<List<Drawing>> GetByUserAsync(int userId);
    }
}
