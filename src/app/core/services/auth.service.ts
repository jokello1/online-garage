import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject, Observable } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser: Observable<User | null>;

  // Mock users for demo
  private mockUsers: User[] = [
    { id: 1, email: 'owner@test.com', name: 'John Doe', role: 'owner' },
    { id: 2, email: 'workshop@test.com', name: 'AutoFix Workshop', role: 'workshop' },
    { id: 3, email: 'qa@test.com', name: 'QA Manager', role: 'qa' }
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    const storedUser = this.isBrowser() ? localStorage.getItem('currentUser') : null;
    this.currentUserSubject = new BehaviorSubject(
      storedUser ? JSON.parse(storedUser) : null
    );
    this.currentUser = this.currentUserSubject.asObservable();
  }

  private isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  login(email: string, password: string): Observable<any> {
    return new Observable(observer => {
      // Mock authentication
      const user = this.mockUsers.find(u => u.email === email);
      
      if (user && password === 'password') {
        if (this.isBrowser()) {
          localStorage.setItem('currentUser', JSON.stringify(user));
          localStorage.setItem('token', 'mock-jwt-token');
        }
        this.currentUserSubject.next(user);
        observer.next({ success: true, user });
      } else {
        observer.error({ message: 'Invalid credentials' });
      }
      
      observer.complete();
    });
  }

  logout(): void {
    if (this.isBrowser()) {
      localStorage.removeItem('currentUser');
      localStorage.removeItem('token');
    }
    this.currentUserSubject.next(null);
  }

  register(userData: any): Observable<any> {
    return new Observable(observer => {
      // Mock registration
      const newUser: User = {
        id: this.mockUsers.length + 1,
        email: userData.email,
        name: userData.name,
        role: userData.role
      };
      
      this.mockUsers.push(newUser);
      observer.next({ success: true, user: newUser });
      observer.complete();
    });
  }
}