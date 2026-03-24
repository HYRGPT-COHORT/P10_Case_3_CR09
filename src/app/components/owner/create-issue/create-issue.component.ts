import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

import { IssueService } from '../../../services/issue.service';
import { ProjectService } from '../../../services/project.service';
import { UserService } from '../../../services/user.service';

import { Project } from '../../../models/project';
import { User } from '../../../models/user';

@Component({
  selector: 'app-create-issue',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-issue.component.html'
})
export class CreateIssueComponent implements OnInit {

  private fb = inject(FormBuilder);
  private issueService = inject(IssueService);
  private projectService = inject(ProjectService);
  private userService = inject(UserService);
  private router = inject(Router);
  private toast = inject(ToastrService);

  user = JSON.parse(localStorage.getItem('user')!);

  projects: Project[] = [];
  assignees: User[] = [];

  priorities = ['LOW', 'MEDIUM', 'HIGH'];
  types = ['BUG', 'TASK', 'STORY'];

  loading = false;

  // 🔥 PRIME NUMBER VALIDATOR
  primeValidator(control: AbstractControl): ValidationErrors | null {
    const n = Number(control.value);

    if (!n || n < 2) return { notPrime: true };

    for (let i = 2; i <= Math.sqrt(n); i++) {
      if (n % i === 0) return { notPrime: true };
    }

    return null;
  }

  form = this.fb.group({

    summary: [
      '',
      [
        Validators.required,
        Validators.maxLength(150),
        Validators.pattern(/^[a-zA-Z0-9\s\-\/|.{}]+$/)
      ]
    ],

    type: ['', Validators.required],
    projectId: ['', Validators.required],

    description: ['', Validators.maxLength(500)],

    priority: ['', [Validators.required, Validators.maxLength(500)]],
    assignee: ['', Validators.required],

    tags: ['', Validators.maxLength(100)],

    storyPoint: [
      '',
      [Validators.required, Validators.pattern(/^\d+$/), this.primeValidator]
    ],

    sprint: ['', Validators.pattern(/^\d+$/)]

  });

  ngOnInit() {

    this.projectService
      .getProjectsByOwner(this.user.userId)
      .subscribe(data => (this.projects = data));

    this.userService
      .getAllUsers()
      .subscribe(data =>
        (this.assignees = data.filter(u => u.role === 'ASSIGNEE'))
      );
  }

  submit() {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;

    const f = this.form.getRawValue();

    // 🔥 SAFE PAYLOAD — NO TYPE ERRORS
    const payload = {

      summary: f.summary!,
      description: f.description || '',

      type: f.type!,

      projectId: Number(f.projectId),

      priority: f.priority!,

      assignee: String(f.assignee), // IMPORTANT — backend expects string

      tags: f.tags || '',

      storyPoint: Number(f.storyPoint),

      sprint: f.sprint ? String(f.sprint) : '',

      status: 'TO_DO',

      createdBy: String(this.user.userId)

    };

    this.issueService.createIssue(payload)
      .subscribe({
        next: () => {
          this.toast.success('Issue created successfully');

          this.form.reset();
          this.loading = false;

          this.router.navigate(['/owner/dashboard']);
        },
        error: (err) => {

          if (err.error) {
            Object.values(err.error).forEach((msg: any) => {
              this.toast.error(msg);
            });
          } else {
            this.toast.error('Failed to create issue');
          }

          this.loading = false;   // 🔥 ALWAYS RESET
        }
      });

  }

  get f() {
    return this.form.controls;
  }

}