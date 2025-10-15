import { Routes } from '@angular/router';
import { EmployeeComponent } from './employee/employee';
import { ProjectComponent } from './project/project';

export const routes: Routes = [
  { path: 'employees', component: EmployeeComponent },
  { path: 'project/:employeeId', component: ProjectComponent },
  { path: '', redirectTo: '/employees', pathMatch: 'full' }
];
