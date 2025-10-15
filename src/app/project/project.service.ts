import { Injectable } from '@angular/core';

export interface Project {
  id: number;
  employeeId: number;
  name: string;         // employee name
  email: string;        // employee email
  role: string;         // employee role
  projectName: string;
  startDate: string;
  status: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  private projects: Project[] = [];
  private projectCounter = 1; // Auto-increment project IDs

  constructor() { }

  // Add a new project
  addProject(project: Omit<Project, 'id'>) {
    
    const newProject: Project = { ...project, id: this.projectCounter++ };
    this.projects.push(newProject);
    console.log('%c✅ Project added:', 'color: green; font-weight: bold;', newProject);
  console.log('%c📋 All Projects:', 'color: blue;', this.projects);
  }

  // Update an existing project
  updateProject(project: Project) {
    const index = this.projects.findIndex(p => p.id === project.id);
    if (index !== -1) {
      this.projects[index] = project;
    }
  }

  // Delete a project by ID
  deleteProject(id: number) {
    this.projects = this.projects.filter(p => p.id !== id);
  }

  // Get all projects for a specific employee
  getProjectsByEmployee(employeeId: number): Project[] {
    return this.projects.filter(p => p.employeeId === employeeId);
  }

  // Get a project by project ID
  getProjectById(projectId: number): Project | undefined {
    return this.projects.find(p => p.id === projectId);
  }

  // Optional: get all projects
  getAllProjects(): Project[] {
    return this.projects;
  }
  
}
