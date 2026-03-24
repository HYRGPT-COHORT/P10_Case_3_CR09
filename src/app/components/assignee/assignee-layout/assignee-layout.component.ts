import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IssueService } from '../../../services/issue.service';

@Component({
  selector: 'app-assignee-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './assignee-layout.component.html'
})
export class AssigneeLayoutComponent implements OnInit {

  private router = inject(Router);
  private issueService = inject(IssueService);

  user: any = null;

  // 🔥 store issues list
  issues: any[] = [];

  ngOnInit() {

    const u = localStorage.getItem('user');
    this.user = u ? JSON.parse(u) : null;

    if (!this.user) return;

    // 🔥 CALL ASSIGNEE API
    this.issueService
      .getIssuesByAssignee(this.user.userId)
      .subscribe({
        next: data => this.issues = data,
        error: err => console.error(err)
      });

  }

  logout() {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

}