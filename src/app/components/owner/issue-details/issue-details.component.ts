import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { IssueService } from '../../../services/issue.service';
import { IssueForm } from '../../../models/issue-form';
import { User } from '../../../models/user';
import { UserService } from '../../../services/user.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-issue-details',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './issue-details.component.html'
})
export class IssueDetailsComponent implements OnInit {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private issueService = inject(IssueService);
  private userService = inject(UserService);
  private fb = inject(FormBuilder);
  private toast = inject(ToastrService);

  issue!: IssueForm;
  editMode = false;

  priorities = ['LOW', 'MEDIUM', 'HIGH'];
  statuses = ['TO_DO', 'DEVELOPMENT', 'TESTING', 'COMPLETED'];
  types = ['BUG', 'TASK', 'STORY'];
  assignees: User[] = [];

 

  form = this.fb.nonNullable.group({
    summary: ['', Validators.required],
    description: ['', Validators.required],
    priority: ['', Validators.required],
    status: ['', Validators.required],
    type: ['', Validators.required],
    assignee: [''],
    storyPoint: [0],
    sprint: [''],
    tags: ['']
  });

  ngOnInit() {

    const id = Number(this.route.snapshot.paramMap.get('id'));

     this.userService.getAllUsers().subscribe(u => this.assignees = u.filter(user => user.role === 'ASSIGNEE'));

    this.issueService.getIssueById(id)
      .subscribe(data => {
        this.issue = data;
        this.form.patchValue(data);
      });

  }

  enableEdit() {
    this.editMode = true;
  }
  getAssigneeName(): string {

  if (!this.issue || !this.assignees.length) return 'Unassigned';

  const user = this.assignees.find(
    a => String(a.userId) === String(this.issue.assignee)
  );

  return user ? user.name : 'Unassigned';
}


getAssigneeEmail(): string {

  if (!this.issue || !this.assignees.length) return '';

  const user = this.assignees.find(
    a => String(a.userId) === String(this.issue.assignee)
  );

  return user ? user.email : '';
}

  updateIssue() {
  if (this.form.invalid) return;

  const formData = this.form.getRawValue();

  const payload = {
    ...this.issue,
    ...formData
  };

  this.issueService.updateIssue(this.issue.id!, payload)
    .subscribe({
      next: () => {
        this.toast.success('Issue updated successfully');
        this.editMode = false;
      },
      error: (err) => {
        // Handle backend validation errors
        if (err.error) {
          Object.values(err.error).forEach((msg: any) => {
            this.toast.error(msg);
          });
        } else {
          this.toast.error('Failed to update issue');
        }
      }
    });
}

  cancelEdit() {
    this.editMode = false;
    this.form.patchValue(this.issue);
  }
}