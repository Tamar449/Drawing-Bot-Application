using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Models
{
    public class DrawingRequest
    {
        public string Prompt { get; set; } = "";
        public DrawingState CurrentDrawing { get; set; } = new();
        public int CanvasWidth { get; set; } = 800;
        public int CanvasHeight { get; set; } = 600;
    }
}
