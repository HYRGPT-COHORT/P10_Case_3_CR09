
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';
import { Router } from '@angular/router';
import { ProjectService } from '../../../services/project.service';
import { Project } from '../../../models/project';
import { ToastrService } from 'ngx-toastr';  // 🔥 Add this import

@Component({
  selector: 'app-create-project',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-project.component.html',
  styleUrls: ['./create-project.component.css']
})
export class CreateProjectComponent {

  private fb = inject(FormBuilder);
  private projectService = inject(ProjectService);
  private router = inject(Router);
  private toast = inject(ToastrService);  // 🔥 Inject toast service

  user = JSON.parse(localStorage.getItem('user')!);

  loading = false;

  // 🔥 CUSTOM VALIDATOR — END DATE >= START DATE
  dateValidator(group: AbstractControl): ValidationErrors | null {

    const start = group.get('startDate')?.value;
    const end = group.get('endDate')?.value;

    if (!start || !end) return null;

    return end < start ? { dateInvalid: true } : null;
  }

  form = this.fb.group({

    projectName: [
      '',
      [
        Validators.required,
        Validators.maxLength(150),
        Validators.pattern(/^[a-zA-Z0-9\-\/|.{} ]+$/)
      ]
    ],

    startDate: ['', Validators.required],
    endDate: ['', Validators.required]

  }, { validators: this.dateValidator });


  get f() {
    return this.form.controls;
  }


  submit() {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      
      // 🔥 Show specific validation error
      if (this.form.errors?.['dateInvalid']) {
        this.toast.warning('End date must be after start date');
      } else {
        this.toast.warning('Please fill in all required fields correctly');
      }
      
      return;
    }

    const payload: Project = {
      projectId: 0,
      projectName: this.form.value.projectName!,
      startDate: this.form.value.startDate!,
      endDate: this.form.value.endDate!,
      projectOwnerId: this.user.userId
    };

    this.loading = true;

    this.projectService.createProject(payload).subscribe({

      next: () => {
        this.toast.success('Project created successfully');  // 🔥 Success toast
        this.loading = false;
        this.router.navigate(['/owner/dashboard']);
      },

      error: (err) => {  // 🔥 Enhanced error handling
        // Handle backend validation errors
        if (err.error && typeof err.error === 'object') {
          Object.values(err.error).forEach((msg: any) => {
            this.toast.error(msg);
          });
        } else if (err.error && typeof err.error === 'string') {
          this.toast.error(err.error);
        } else {
          this.toast.error('Failed to create project');
        }
        
        this.loading = false;  // 🔥 ALWAYS RESET LOADING
      }

    });
  }

}
