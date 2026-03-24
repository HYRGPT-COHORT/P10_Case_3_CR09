import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { IssueService } from '../../../services/issue.service';
import { IssueForm } from '../../../models/issue-form';

@Component({
  selector: 'app-assignee-issue-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './assignee-issue-details.component.html'
})
export class AssigneeIssueDetailsComponent implements OnInit {

  private route = inject(ActivatedRoute);
  private issueService = inject(IssueService);
  private router = inject(Router);

  issue!: IssueForm;

  statuses = ['TO_DO', 'DEVELOPMENT', 'TESTING', 'COMPLETED'];

  selectedStatus = '';
  originalStatus = '';

  ngOnInit() {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.issueService.getIssueById(id).subscribe(data => {
      this.issue = data;
      this.selectedStatus = data.status!;
      this.originalStatus = data.status!;
    });

  }

  // 🔥 Button enabled only if changed
  get statusChanged(): boolean {
    return this.selectedStatus !== this.originalStatus;
  }

  saveStatus() {

    if (!this.statusChanged) return;

    const payload = {
      ...this.issue,
      status: this.selectedStatus
    };

    this.issueService.updateIssue(this.issue.id!, payload)
      .subscribe({
        next: () => {
          // alert('Status updated');
          this.originalStatus = this.selectedStatus;
          this.router.navigate(['/assignee/dashboard']);
        },
        error: () => alert('Update failed')
      });

  }

}