using UserService.Domain.Entities;


public interface IUserService
{
    Task RegisterUser(UserService.Domain.Entities.User user);
    Task<bool> ValidateUser(string email, string password);

}
