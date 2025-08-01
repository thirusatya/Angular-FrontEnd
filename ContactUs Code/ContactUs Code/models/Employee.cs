using System.ComponentModel.DataAnnotations;

namespace ContactUs_Code.models
{
    public class Employee
    {
        [Key]
        public Guid Id { get; set; }

        public string? Name { get; set; }
        public string? Email { get; set; }
        public string? MobileNumber { get; set; }

        public string? Message { get; set; }

        public DateTime CreatedAt { get; set; }

        public DateTime UpdatedAt { get; set; }
    }
}
