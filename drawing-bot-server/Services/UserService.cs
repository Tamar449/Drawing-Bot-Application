using Data.Interfaces;
using Data.Models;
using Services.Interfaces;
using System.Threading.Tasks;

namespace Services
{
    public class UserService : IUserService
    {
        private readonly IUserRepository _repository;

        public UserService(IUserRepository repository)
        {
            _repository = repository;
        }

        public async Task<(User? User, string? Error)> RegisterAsync(string username, string email)
        {
            if (string.IsNullOrWhiteSpace(username))
                return (null, "Username is required");

            if (string.IsNullOrWhiteSpace(email))
                return (null, "Email is required");

            if (await _repository.GetByEmailAsync(email) != null)
                return (null, "Email already exists");

            var user = new User
            {
                Username = username,
                Email = email
            };

            await _repository.AddAsync(user);
            await _repository.SaveChangesAsync();

            return (user, null);
        }

        public async Task<(User? User, string? Error)> LoginAsync(string email)
        {
            if (string.IsNullOrWhiteSpace(email))
                return (null, "Email is required");

            var user = await _repository.GetByEmailAsync(email);

            if (user == null)
                return (null, "User not found");

            return (user, null);
        }
    }
}