import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Issue } from '../models/issue';
import { Observable } from 'rxjs';
import { IssueForm } from '../models/issue-form';

@Injectable({ providedIn: 'root' })
export class IssueService {

  private http = inject(HttpClient);
  private API = '/api/issues';

  getIssuesByProject(projectId: number): Observable<Issue[]> {
    return this.http.get<Issue[]>(`${this.API}/project/${projectId}`);
  }

  createIssue(IssueForm: IssueForm): Observable<IssueForm> {
    return this.http.post<IssueForm>(this.API, IssueForm);
  }

  getIssueById(id: number) {
    return this.http.get<Issue>(`${this.API}/${id}`);
  }

  updateIssue(id: number, issue: IssueForm) {
    return this.http.put<Issue>(`${this.API}/${id}`, issue);
  }

  getIssuesByCreator(createdBy:number){
    return this.http.get<IssueForm[]>(`${this.API}/owner/${createdBy}`);
  }

  getIssuesByAssignee(assignee:number){
    return this.http.get<IssueForm[]>(`${this.API}/assignee/${assignee}`);
  }
}