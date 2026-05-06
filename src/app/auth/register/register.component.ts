import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
})
export class RegisterComponent {
  registerForm: FormGroup;
  message: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
  ) {
    this.registerForm = this.fb.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      countryCode: ['+91', Validators.required],
      phoneNumber: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(8)]],
    });
  }

  showPassword = false;
  loading = false;

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  isInvalid(field: string): boolean {
    const control = this.registerForm.get(field);
    return !!(control && control.invalid && control.touched);
  }

  onSubmit() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.loading = true;

    const formValue = this.registerForm.value;

    const payload = {
      username: formValue.username,
      email: formValue.email,
      password: formValue.password,
      phone: {
        countryCode: formValue.countryCode,
        phoneNumber: Number(formValue.phoneNumber),
      },
    };

    this.authService.register(payload).subscribe({
      next: (res) => {
        this.loading = false;
        this.message = '🎉 Account created successfully!';
      },
      error: () => {
        this.loading = false;
        this.message = '❌ Registration failed';
      },
    });
  }
}
