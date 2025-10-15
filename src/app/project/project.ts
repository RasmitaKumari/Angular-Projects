import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService, Employee } from '../employee/employee.service';
import { ProjectService, Project } from './project.service';

@Component({
  selector: 'app-project',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './project.html',
  styleUrl:'./project.css',
})
export class ProjectComponent implements OnInit {
  projectForm: FormGroup;
  employeeId!: number;
  employee!: Employee;
  projects: Project[] = []; // local list to display in table

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private employeeService: EmployeeService,
    public projectService: ProjectService // public for template access
  ) {
    this.projectForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      role: ['', Validators.required],
      projectName: ['', Validators.required],
      startDate: ['', Validators.required],
      status: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.employeeId = +this.route.snapshot.paramMap.get('employeeId')!;
    this.employee = this.employeeService.getEmployeeById(this.employeeId)!;

    // Patch employee data into form
    this.projectForm.patchValue({
      name: this.employee.name,
      email: this.employee.email,
      role: this.employee.role
    });

    // Load existing projects for this employee
    this.loadProjects();
  }

  loadProjects() {
    this.projects = this.projectService.getProjectsByEmployee(this.employeeId);
  }

  saveProject() {
    if (this.projectForm.invalid) return;

    this.projectService.addProject({
      employeeId: this.employeeId,
      ...this.projectForm.value
    });

    // Reload table to show the new project
    this.loadProjects();

    // Optionally reset project fields only, keep employee fields
    this.projectForm.patchValue({
      projectName: '',
      startDate: '',
      status: ''
    });
  }

  cancel() {
    this.router.navigate(['/employees']); // only navigate if user explicitly clicks cancel
  }
}
