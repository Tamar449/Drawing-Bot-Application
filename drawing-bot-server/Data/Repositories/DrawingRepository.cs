using Data.Interfaces;
using Data.Models;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Data.Repositories
{
    public class DrawingRepository : IDrawingRepository
    {
        private readonly AppDbContext _context;

        public DrawingRepository(AppDbContext context)
        {
            _context = context;
        }

         public async Task<Drawing> AddDrawingAsync(Drawing drawing)
        {
            _context.Drawings.Add(drawing);
            await _context.SaveChangesAsync();
            return drawing;
        }

        public async Task<Drawing?> GetByIdAsync(int id)
        {
            return await _context.Drawings
                .FirstOrDefaultAsync(d => d.Id == id);
        }

        public async Task<List<Drawing>> GetByUserIdAsync(int userId)
        {
            return await _context.Drawings
                .Where(d => d.UserId == userId)
                .OrderByDescending(d => d.CreatedAt)
                .ToListAsync();
        }
    }
}
