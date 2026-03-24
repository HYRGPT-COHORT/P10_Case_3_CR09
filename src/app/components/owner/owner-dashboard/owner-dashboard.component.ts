import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProjectService } from '../../../services/project.service';
import { IssueService } from '../../../services/issue.service';
import { Project } from '../../../models/project';

import { OwnerSidebarComponent } from '../owner-sidebar/owner-sidebar.component';
import { OwnerHeaderComponent } from '../owner-header/owner-header.component';
import { KanbanComponent } from '../kanban/kanban.component';
import { Issue } from '../../../models/issue';
import { UserService } from '../../../services/user.service';
import { User } from '../../../models/user';

@Component({
  selector: 'app-owner-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    OwnerHeaderComponent,
    KanbanComponent   // 🔥 MISSING BEFORE
  ],
  templateUrl: './owner-dashboard.component.html'
})
export class OwnerDashboardComponent implements OnInit {

  private projectService = inject(ProjectService);
  private issueService = inject(IssueService);
  private userService = inject(UserService);

  projects: Project[] = [];
  allIssues: Issue[] = [];
  filteredIssues: Issue[] = [];

  assignees: User[] = [];
  assigneeMap: Map<any, string> = new Map();

  user: any;
  selectedProjectId?: number;

  ngOnInit() {

    // 🔥 Load assignee users
    this.userService.getAllUsers()
      .subscribe(users => {

        this.assignees = users.filter(u => u.role === 'ASSIGNEE');

        this.assigneeMap = new Map(
          this.assignees.map(a => [a.userId, a.name])
        );

      });

    this.user = JSON.parse(localStorage.getItem('user')!);

    this.projectService
      .getProjectsByOwner(this.user.userId)
      .subscribe(data => {

        this.projects = data;

        if (data.length > 0) {
          this.selectedProjectId = data[0].projectId;
          this.loadIssues();
        }

      });
  }

  loadIssues() {
    this.issueService.getIssuesByProject(this.selectedProjectId!)
      .subscribe(data => {
        this.allIssues = data;
        this.filteredIssues = data;
      });
  }

  applyFilters(f: any) {

    const text = (f.searchText ?? '').toLowerCase();

    this.filteredIssues = this.allIssues.filter(issue => {

      const matchesSearch =
        !text ||
        issue.summary.toLowerCase().includes(text) ||
        issue.description.toLowerCase().includes(text);

      const matchesAssignee =
        !f.assignee || String(issue.assignee) === String(f.assignee);

      const matchesPriority =
        !f.priority || issue.priority === f.priority;

      return matchesSearch && matchesAssignee && matchesPriority;

    });

  }

  onProjectChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedProjectId = Number(value);
    this.loadIssues();
  }

}