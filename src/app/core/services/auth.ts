import { Injectable, signal } from "@angular/core";

// auth.ts
@Injectable({ providedIn: 'root' })
export class AuthService {
   private authenticated = signal<boolean>(localStorage.getItem('isAdminLogged')==='true');

   isLoggedIn() {
    return this.authenticated();
   }


   login(password:string): boolean {
    if(password === 'admin123') {
      this.authenticated.set(true);
      localStorage.setItem('isAdminLogged', 'true');
      return true;
    }
    return false;
    }
    logout() {
      this.authenticated.set(false);
      localStorage.removeItem('isAdminLogged');
    }
   }