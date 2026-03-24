
import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../services/user.service';
import { ToastrService } from 'ngx-toastr';  // 🔥 Add this import

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  private fb = inject(FormBuilder);
  private userService = inject(UserService);
  private router = inject(Router);
  private toast = inject(ToastrService);  // 🔥 Inject toast service

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  get f() {
    return this.form.controls;
  }

  submit() {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toast.warning('Please fill in all required fields');  // 🔥 Toast for validation
      return;
    }

    const payload = {
      email: this.form.value.email!,
      password: this.form.value.password!
    };

    this.userService.login(payload).subscribe({
      next: (res: any) => {
        console.log(res);

        localStorage.setItem('user', JSON.stringify(res));

        this.toast.success('Login successful! Redirecting...');  // 🔥 Success toast

        if (res.role === 'PROJECT_OWNER') {
          this.router.navigate(['/owner/dashboard']);
        } else {
          this.router.navigate(['/assignee/dashboard']);
        }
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
          this.toast.error('Invalid email or password');
        }
      }
    });
  }
}
