using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Models
{
    public class DrawingShape
    {
        public string Id { get; set; } = Guid.NewGuid().ToString();
        public string Name { get; set; } = string.Empty; 
        public ShapeType Type { get; set; }

        public double X { get; set; }
        public double Y { get; set; }

        public double? Width { get; set; }
        public double? Height { get; set; }
        public double? Radius { get; set; }

        public string? Fill { get; set; }
        public string? Stroke { get; set; }
        public double? StrokeWidth { get; set; }

        public List<double>? Points { get; set; }

        public string? Text { get; set; }
        public double? FontSize { get; set; }

        public int? Sides { get; set; }
        public double? InnerRadius { get; set; }
        public double? OuterRadius { get; set; }

        public string? PathData { get; set; }
        public string? ImageUrl { get; set; }
    }
}
