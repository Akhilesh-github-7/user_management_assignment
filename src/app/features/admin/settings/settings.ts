import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-settings',
  imports: [ReactiveFormsModule, MatButtonModule, MatInputModule, MatCardModule],
  templateUrl: './settings.html',
  styleUrl: './settings.scss',
})
export class Settings {
  passwordForm = new FormGroup({
    newPassword: new FormControl('', [Validators.required, Validators.minLength(6)])
  });

  changePassword() {
    if (this.passwordForm.valid) {
      alert('Password updated in-memory configuration string!');
      this.passwordForm.reset();
    }
  }
}
