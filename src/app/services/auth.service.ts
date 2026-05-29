import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface User {
  name: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private userSub = new BehaviorSubject<User | null>(this.loadUser());
  user$ = this.userSub.asObservable();

  private loadUser(): User | null {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = localStorage.getItem('bitbox_user');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          return null;
        }
      }
    }
    return null;
  }

  login(user: User) {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('bitbox_user', JSON.stringify(user));
    }
    this.userSub.next(user);
  }

  logout() {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem('bitbox_user');
    }
    this.userSub.next(null);
  }

  getCurrentUser(): User | null {
    return this.userSub.value;
  }
}
