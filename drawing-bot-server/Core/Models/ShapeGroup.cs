using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Models
{
    public class ShapeGroup
    {
        public string Id { get; set; } = Guid.NewGuid().ToString();
        public string Name { get; set; } = string.Empty;

        public double X { get; set; }
        public double Y { get; set; }
        public double? Rotation { get; set; }
        public double? Opacity { get; set; }

        public List<DrawingShape> Shapes { get; set; } = new();
    }
}
