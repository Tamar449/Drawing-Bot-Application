using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Data.Models;

namespace Data.Interfaces
{
    public interface IDrawingRepository
    {
        Task<Drawing> AddDrawingAsync(Drawing drawing);

        Task<Drawing?> GetByIdAsync(int id);

        Task<List<Drawing>> GetByUserIdAsync(int userId);
    }
}
