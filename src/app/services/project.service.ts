import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Project } from '../models/project';

@Injectable({ providedIn: 'root' })
export class ProjectService {

  private http = inject(HttpClient);
  private API = '/api/projects';

  getProjectsByOwner(projectOwnerId: number): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.API}/owner/${projectOwnerId}`);
  }

  createProject(project: Project): Observable<Project> {
    return this.http.post<Project>(this.API, project);
  }

  getAllProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(this.API);
  }


}