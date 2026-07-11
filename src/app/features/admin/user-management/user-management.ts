import { Component, computed, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { UserService } from '../../../core/services/user';
import { User } from '../../../core/models/user.model';

@Component({
  selector: 'app-user-management',
  imports: [ReactiveFormsModule, MatTableModule, MatButtonModule, MatInputModule, MatCardModule, MatIconModule],
  templateUrl: './user-management.html',
  styleUrl: './user-management.scss',
})
export class UserManagement {
  private userService = inject(UserService);
  
  displayedColumns: string[] = ['id','name','email','actions'];
  searchControl = new FormControl('', { nonNullable: true} );

  isEditMode = signal(false);
  editingUserId = signal<number | null>(null);

  filteredUsers = computed(()=> {
    const data = this.userService.users();
    const query = this.searchControl.value.trim().toLowerCase().trim();
    if(!query) return data;
    return data.filter(u => u.name.toLowerCase().includes(query) || u.email.toLowerCase().includes(query));
  });

  userForm =  new FormGroup({
    name: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl('', Validators.required),
    address: new FormControl('', Validators.required),
  });

  selectUserForEdit(user: User){
    this.isEditMode.set(true);
    this.editingUserId.set(user.id);
    this.userForm.setValue({
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: user.address
    });
  }

  saveUser(){
    if(this.userForm.invalid) return;

    const formData = this.userForm.value as Omit<User, 'id'>;

    if(this.isEditMode()){
      this.userService.updateUser(this.editingUserId()!, formData);
    }else{
      this.userService.createUser({ ...formData, role: 'User'});
    }
    this.resetForm();
  }
  deleteUser(id: number) {
    if(confirm('Are you sure you want to drop this database record?')) {
      this.userService.deleteUser(id);
      if (this.editingUserId() === id) this.resetForm();
    }
  }

  resetForm() {
    this.isEditMode.set(false);
    this.editingUserId.set(null);
    this.userForm.reset();
  }

}
