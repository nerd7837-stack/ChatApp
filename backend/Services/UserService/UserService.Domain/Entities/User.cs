//using System;
//using System.Collections.Generic;
//using System.Text;

namespace UserService.Domain.Entities;

public class User
{
    public int Id { get; set; }
    public string DisplayName { get; set; }
    public string Email { get; set; }
    public DateTime DateOfBirth { get; set; }
    public string PasswordHash { get; set; }
    public DateTime CreatedOn { get; set; }
}

