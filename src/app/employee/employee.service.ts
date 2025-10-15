// src/app/employee/employee.service.ts
import { Injectable } from '@angular/core';

export interface Employee {
  id: number;
  name: string;
  email: string;
  role: string;
}

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private employees: Employee[] = [
    { id: 1, name: 'Rasmita K', email: 'rasmi.sharma@gmail.com', role: 'Developer' },
    { id: 2, name: 'Avani Thakkar', email: 'avani@gmail.com', role: 'Manager' }
  ];

  getEmployees() {
    return this.employees;
  }

  getEmployeeById(id: number) {
    return this.employees.find(e => e.id === id);
  }

  addEmployee(employee: Employee) {
    this.employees.push(employee);
  }

  updateEmployee(employee: Employee) {
    const index = this.employees.findIndex(e => e.id === employee.id);
    if (index !== -1) this.employees[index] = employee;
  }

  deleteEmployee(id: number) {
    this.employees = this.employees.filter(e => e.id !== id);
  }
}
