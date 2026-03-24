import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IssueService } from '../../../services/issue.service';
import { IssueForm } from '../../../models/issue-form';
import { Router } from '@angular/router';
import { ProjectService } from '../../../services/project.service';
import { Project } from '../../../models/project';

@Component({
  selector: 'app-assignee-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './assignee-dashboard.component.html'
})
export class AssigneeDashboardComponent implements OnInit {

  private issueService = inject(IssueService);
  private router = inject(Router);
  private projectService = inject(ProjectService);

  user: any = JSON.parse(localStorage.getItem('user')!);

  issues: IssueForm[] = [];
  filteredIssues: IssueForm[] = [];
  projectMap: Map<number, string> = new Map();
  projects: Project[] = [];

  todo: IssueForm[] = [];
  dev: IssueForm[] = [];
  testing: IssueForm[] = [];
  done: IssueForm[] = [];

  ngOnInit() {
    this.loadIssues();

    this.projectService.getAllProjects()
      .subscribe(data => {
        this.projects = data;
        this.projectMap = new Map(
          this.projects.map(p => [p.projectId, p.projectName])
        );
        console.log('Project Map:', this.projectMap);
      });
  }

  loadIssues() {

    this.issueService
      .getIssuesByAssignee(this.user.userId)
      .subscribe(data => {

        // Only issues assigned to this assignee
        this.issues = data.filter(
          i => String(i.assignee) === String(this.user.userId)
        );

        this.filteredIssues = this.issues;

        this.splitByStatus();
      });

  }

  getPriorityClass(priority: string) {

  switch (priority) {

    case 'HIGH':
      return 'bg-danger';

    case 'MEDIUM':
      return 'bg-warning text-dark';

    case 'LOW':
      return 'bg-success';

    default:
      return 'bg-secondary';
  }

}

  splitByStatus() {

    this.todo = this.filteredIssues.filter(i => i.status === 'TO_DO');
    this.dev = this.filteredIssues.filter(i => i.status === 'DEVELOPMENT');
    this.testing = this.filteredIssues.filter(i => i.status === 'TESTING');
    this.done = this.filteredIssues.filter(i => i.status === 'COMPLETED');

  }

  onSearch(event: Event) {

    const text = (event.target as HTMLInputElement).value.toLowerCase();

    this.filteredIssues = this.issues.filter(i =>
      i.summary.toLowerCase().includes(text) ||
      i.description.toLowerCase().includes(text)
    );

    this.splitByStatus();
  }

  logout() {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

  goToIssue(id: number) {
    this.router.navigate(['/assignee/issue', id]);
  }

}