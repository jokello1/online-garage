import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { User } from '../../../core/models/user.model';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: false
})
export class HeaderComponent {
  @Input() user!: User;
  @Output() menuToggle = new EventEmitter<void>();

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }

  toggleMenu(): void {
    this.menuToggle.emit();
  }

  getDashboardTitle(): string {
    switch(this.user.role) {
      case 'owner': return 'Car Owner Dashboard';
      case 'workshop': return 'Workshop Dashboard';
      case 'qa': return 'QA Dashboard';
      default: return 'Dashboard';
    }
  }
}




