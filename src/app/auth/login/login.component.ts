import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  form = this.fb.group({
    userEmail: ['', Validators.required],
    password: ['', Validators.required],
  });

  loading = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
  ) {}

  login() {
    if (this.form.invalid) return;

    this.loading = true;

    this.auth.login(this.form.value).subscribe({
      next: (res: any) => {
        this.auth.saveTokens(res);

        const decoded = this.decodeToken(res.accessToken);

        localStorage.setItem('userId', decoded?.userId);

        this.router.navigate(['/']);
      },
      error: () => {
        this.error = 'Invalid credentials';
        this.loading = false;
      },
    });
  }

  decodeToken(token: string): any {
    try {
      return JSON.parse(atob(token.split('.')[1]));
    } catch (e) {
      return null;
    }
  }
  loginWithGoogle() {
    window.location.href = 'http://localhost:8080/api/v1/oauth2/login';
  }
}
