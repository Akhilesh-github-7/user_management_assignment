import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { User } from '../models/user.model';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private http = inject(HttpClient);

  private usersSignal = signal<User[]>([]);
  public readonly users = this.usersSignal.asReadonly();

  constructor() {
    this.initializeData();
  }

  private async initializeData() {
    try {
      const data = await firstValueFrom(this.http.get<User[]>('assets/data/dummy-users.json'));
      this.usersSignal.set(data);
    } catch (error) {
      console.error('Failed to load dummy users data:', error);
  }
  }

  createUser(user: Omit<User, 'id'>){
    const newId = this.usersSignal().length > 0 ? Math.max(...this.usersSignal().map(u => u.id)) + 1: 1;
    const newUser: User = {...user, id: newId};
    this.usersSignal.update(users => [...users, newUser]);
  }

  updateUser(id: number, updatedData: Partial<User>){
    this.usersSignal.update(users => users.map(user => user.id === id ? {...user, ...updatedData}: user));
  }

  deleteUser(id: number){
    this.usersSignal.update(users => users.filter(user => user.id !== id));
  }
}
