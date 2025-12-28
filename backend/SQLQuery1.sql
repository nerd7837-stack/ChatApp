CREATE FUNCTION fn_GetUserAge(@dob DATE)
RETURNS INT
AS
BEGIN
    RETURN DATEDIFF(YEAR, @dob, GETDATE())
END

CREATE FUNCTION fn_GetAllUsers()
RETURNS TABLE
AS
RETURN
(
    SELECT Id, DisplayName, Email FROM Users
)


CREATE PROCEDURE sp_GetUserByEmail
    @Email NVARCHAR(100)
AS
BEGIN
    SELECT * FROM Users WHERE Email = @Email
END
