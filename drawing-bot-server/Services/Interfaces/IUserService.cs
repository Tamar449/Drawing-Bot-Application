using Data.Models;
using System.Threading.Tasks;

namespace Services.Interfaces
{
    public interface IUserService
    {
        Task<(User? User, string? Error)> RegisterAsync(string username, string email);
        Task<(User? User, string? Error)> LoginAsync(string email);
    }
}