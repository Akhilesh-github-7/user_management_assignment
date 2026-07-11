import { Component, computed, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { UserService } from '../../../core/services/user';

@Component({
  selector: 'app-dashboard',
  imports: [MatCardModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  private userService = inject(UserService);
  totalUsers = computed(() => this.userService.users().length);
}
