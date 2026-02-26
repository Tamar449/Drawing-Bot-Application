using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Text.Json.Serialization;

namespace Core.Models
{

    [JsonConverter(typeof(JsonStringEnumConverter))]
    public enum ShapeType
    {
        Rect,
        Circle,
        Ellipse,
        Line,
        Image,
        Text,
        TextPath,
        Star,
        Label,
        Path,
        RegularPolygon
    }
}
