import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { EmployeeService } from './service/employee.service';
import { Employee } from './models/employee';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { provideServerRendering } from '@angular/platform-server';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatCardModule,
    MatButtonModule,
    MatTableModule,
    MatIconModule,
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  title = 'AngularFrontEnd';
  displayedColumns: string[] = [
    'id',
    'name',
    'mobileNumber',
    'email',
    'message',
    'file',
    'edit',
    'delete',
    'createdAt',
    'updatedAt'
  ];
  Employeearray: Employee[] = [];
  Employeeformgroup: FormGroup;
  isEditing: boolean = false; // <- Add this
  selectedFile: File | null = null;
  uploadedFileName: string | null = null;

  constructor(private empservice: EmployeeService, private fb: FormBuilder) {
    this.Employeeformgroup = this.fb.group({
      id: [null],
      name: [''],
      mobileNumber: [''],
      email: [''],
      message: [''],
    });
  }

  ngOnInit(): void {
    this.getemployees();
  }

  getemployees() {
    this.empservice.GetEmployee().subscribe((response) => {
      console.log(response);
      this.Employeearray = response;
    });
  }

  onSubmit() {
    const emp = this.Employeeformgroup.value;

    if (!this.isEditing) {
      // Create mode
      console.log('Creating:', emp);
      const employee: any = {
        name: emp.name,
        mobileNumber: emp.mobileNumber,
        email: emp.email,
        message: emp.message,
      };
      this.empservice.createEmployee(employee).subscribe({
        next: (response) => {
          console.log('Created successfully:', response);
          this.getemployees();
          this.Employeeformgroup.reset();
        },
        error: (error) => {
          console.error('Error creating employee:', error);
        },
      });
    } else {
      // Update mode
      this.empservice.updateEmployee(emp).subscribe({
        next: (response) => {
          console.log('Updated successfully:', response);
          this.getemployees();
          this.Employeeformgroup.reset();
          this.isEditing = false; // Reset after update
        },
        error: (error) => {
          console.error('Error updating employee:', error);
        },
      });
    }
  }

  fillForm(emp: Employee) {
    this.isEditing = true; // <- Set flag
    this.Employeeformgroup.patchValue({
      id: emp.id,
      name: emp.name,
      mobileNumber: emp.mobileNumber,
      email: emp.email,
      message: emp.message,
    });
  }

  deleteEmployee(id: string) {
    this.empservice.deleteEmployee(id).subscribe((res) => {
      console.log(res);
      this.getemployees();
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (!input.files || input.files.length === 0) {
      return;
    }

    const file = input.files[0];

    if (file.name.length > 100) {
      alert('Filename must be 100 characters or less.');
      return;
    }

    const allowedTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];

    if (!allowedTypes.includes(file.type)) {
      alert('Only .pdf and .docx files are allowed.');
      return;
    }

    this.selectedFile = file;
    this.uploadedFileName = file.name;
  }

  downloadAttachment(fileName: string) {
    const url = `https://your-api-url.com/api/employees/download/${fileName}`;
    window.open(url, '_blank'); // or use anchor download logic
  }
}
