import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, MatButtonModule, MatInputModule, MatCardModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private router = inject(Router);
  private authService = inject(AuthService);

  loginForm = new FormGroup({
    password: new FormControl('', Validators.required)
  });

  loginError = signal(false);

  onLogin() {
    const pass = this.loginForm.value.password ?? '';
    if (this.authService.login(pass)) {
      this.router.navigate(['/admin/dashboard']);
    } else {
      this.loginError.set(true);
    }
  }

}
