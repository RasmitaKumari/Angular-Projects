import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { EmployeeService, Employee } from './employee.service';
import { ProjectService, Project } from '../project/project.service';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee.html',
  styleUrl:'./employee.css',
})
export class EmployeeComponent implements OnInit {
  employeeForm: FormGroup;
  employees: Employee[] = [];
  editEmployeeId: number | null = null;
  private employeeCounter = 3;

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private projectService: ProjectService,
    private router: Router
  ) {
    this.employeeForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      role: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.employees = this.employeeService.getEmployees();
  }

  saveEmployee() {
    if (this.employeeForm.invalid) return;

    const { name, email, role } = this.employeeForm.value;

    if (this.editEmployeeId === null) {
      this.employeeService.addEmployee({ id: this.employeeCounter++, name, email, role });
    } else {
      this.employeeService.updateEmployee({ id: this.editEmployeeId, name, email, role });
      this.editEmployeeId = null;
    }

    this.employees = this.employeeService.getEmployees();
    this.employeeForm.reset();
  }

  editEmployee(emp: Employee) {
    this.employeeForm.patchValue({
      name: emp.name,
      email: emp.email,
      role: emp.role
    });
    this.editEmployeeId = emp.id;
  }

  deleteEmployee(id: number) {
    this.employeeService.deleteEmployee(id);
    this.employees = this.employeeService.getEmployees();
  }

  addProject(emp: Employee) {
    this.router.navigate(['/project', emp.id]);
  }

  getProjects(emp: Employee): Project[] {
    return this.projectService.getProjectsByEmployee(emp.id);
  }
}
