using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.DTOs
{
    public class SaveDrawingDto
    {
        public int UserId { get; set; }

        public string Title { get; set; } = string.Empty;

        public string DrawingStateJson { get; set; } = string.Empty;

        public string ChatMessagesJson { get; set; } = string.Empty;
    }
}
