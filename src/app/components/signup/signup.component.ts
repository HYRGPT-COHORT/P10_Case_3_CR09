import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../services/user.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {

  private fb = inject(FormBuilder);
  private userService = inject(UserService);
  private router = inject(Router);
  private toast = inject(ToastrService);

  roles = ['Project Owner', 'Assignee'];

  form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    profileUrl: ['', Validators.required],
    role: ['', Validators.required]
  });

  get f() {
    return this.form.controls;
  }

  imageBase64: string = ''; 
  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      this.imageBase64 = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

  submit() {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toast.warning('Please fill all required fields correctly');
      return;
    }

    const payload = {
      name: this.form.value.name!,
      email: this.form.value.email!,
      password: this.form.value.password!,
      profile: this.imageBase64,
      role: this.form.value.role!
    };

    this.userService.createUser(payload).subscribe({

      next: () => {
        this.toast.success('Account created successfully 🎉');

        this.form.reset();

        // Redirect after short delay (nice UX)
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1200);
      },

      error: (err) => {

        // 🔥 Backend validation messages support
        if (err.error) {

          if (typeof err.error === 'string') {
            this.toast.error(err.error);
          }

          else if (typeof err.error === 'object') {
            Object.values(err.error).forEach((msg: any) => {
              this.toast.error(msg);
            });
          }

          else {
            this.toast.error('Signup failed');
          }

        } else {
          this.toast.error('Server error occurred');
        }

      }

    });
  }
}