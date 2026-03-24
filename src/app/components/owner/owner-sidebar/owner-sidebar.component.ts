import { Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

import { ProjectService } from '../../../services/project.service';
import { IssueService } from '../../../services/issue.service';

@Component({
  selector: 'app-owner-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './owner-sidebar.component.html'
})
export class OwnerSidebarComponent implements OnInit {

  @Input() user: any;

  private router = inject(Router);
  private projectService = inject(ProjectService);
  private issueService = inject(IssueService);

  projectCount = 0;
  issueCount = 0;

  ngOnInit() {

    if (!this.user) return;

    // 🔥 Project count
    this.projectService
      .getProjectsByOwner(this.user.userId)
      .subscribe(p => this.projectCount = p.length);

    // 🔥 Issue count
    this.issueService
      .getIssuesByCreator(this.user.userId)
      .subscribe(i => this.issueCount = i.length);

  }

  logout() {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

}