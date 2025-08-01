using ContactUs_Code.models;
using Dapper;
using System.Data;
using Microsoft.Data.SqlClient;

namespace ContactUs_Code.Database
{
    public class EmployeeRepository
    {
        private readonly IConfiguration _configuration;

        public EmployeeRepository(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        private IDbConnection CreateConnection()
        {
            return new SqlConnection(_configuration.GetConnectionString("DefaultConnection"));
        }

        public async Task<IEnumerable<Employee>> GetAllAsync()
        {
            var sql = "SELECT * FROM Employees";
            using var connection = CreateConnection();
            return await connection.QueryAsync<Employee>(sql);
        }

        public async Task<Employee?> GetByIdAsync(Guid id)
        {
            var sql = "SELECT * FROM Employees WHERE Id = @Id";
            using var connection = CreateConnection();
            return await connection.QueryFirstOrDefaultAsync<Employee>(sql, new { Id = id });
        }

        public async Task<int> CreateAsync(Employee emp)
        {
            emp.Id = Guid.NewGuid();
            emp.CreatedAt = DateTime.Now;
            emp.UpdatedAt = DateTime.Now;
            var sql = @"INSERT INTO Employees (Id, Name, MobileNumber, Email, Message, CreatedAt, UpdatedAt) 
                        VALUES (@Id, @Name, @MobileNumber, @Email, @Message, @CreatedAt, @UpdatedAt)";
            using var connection = CreateConnection();
            return await connection.ExecuteAsync(sql, emp);
        }

        public async Task<int> UpdateAsync(Employee emp)
        {

            Console.WriteLine(emp);
            emp.UpdatedAt = DateTime.Now;
            var sql = @"UPDATE Employees SET 
               Name = @Name, 
               MobileNumber = @MobileNumber, 
               Email = @Email,
               Message = @Message,
               UpdatedAt = @UpdatedAt
            WHERE Id = @Id";
            using var connection = CreateConnection();
            return await connection.ExecuteAsync(sql, emp);
        }

        public async Task<int> DeleteAsync(Guid id)
        {
            var sql = "DELETE FROM Employees WHERE Id = @Id";
            using var connection = CreateConnection();
            return await connection.ExecuteAsync(sql, new { Id = id });
        }
    }
}
