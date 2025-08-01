using ContactUs_Code.Database;
using ContactUs_Code.models;
using Microsoft.AspNetCore.Mvc;

[Route("api/[controller]")]
[ApiController]
public class EmployeesController : ControllerBase
{
    private readonly EmployeeRepository _repository;

public EmployeesController(EmployeeRepository repository)
{
    _repository = repository;
}


    [HttpGet]
    public async Task<IActionResult> GetEmployee()
    {
        var employees = await _repository.GetAllAsync();
        return Ok(employees);
    }

    [HttpPost]
    public async Task<IActionResult> CreateEmployee([FromBody] Employee emp)
    {
        emp.Id = Guid.NewGuid();               
        emp.CreatedAt = DateTime.Now;   

        var result = await _repository.CreateAsync(emp);
        return result > 0 ? Ok(emp) : BadRequest("Insert failed");
    }

    [HttpPut("{id:guid}")]
    public async Task<IActionResult> UpdateEmployee([FromRoute] Guid id, [FromBody] Employee emp)
    {
        var existing = await _repository.GetByIdAsync(id);
        if (existing == null)
            return NotFound("Employee not found");

        emp.Id = id;
        var result = await _repository.UpdateAsync(emp);
        return result > 0 ? Ok(emp) : BadRequest("Update failed");
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> DeleteEmployee([FromRoute] Guid id)
    {
        var existing = await _repository.GetByIdAsync(id);
        if (existing == null)
            return NotFound("Employee not found");

        var result = await _repository.DeleteAsync(id);
        return result > 0 ? Ok(existing) : BadRequest("Delete failed");
    }
}
