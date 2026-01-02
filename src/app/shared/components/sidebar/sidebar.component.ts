import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../../../core/models/user.model';

interface MenuItem {
  id: string;
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
  standalone: false
})
export class SidebarComponent {
  @Input() user!: User;
  @Input() isOpen = true;
  @Output() toggle = new EventEmitter<void>();

  constructor(private router: Router) {}

  getMenuItems(): MenuItem[] {
    switch(this.user?.role) {
      case 'owner':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', route: '/owner/dashboard' },
          { id: 'vehicles', label: 'My Vehicles', icon: 'car', route: '/owner/vehicles' },
          { id: 'requests', label: 'Service Requests', icon: 'file', route: '/owner/requests' },
          { id: 'quotes', label: 'Quotes', icon: 'dollar', route: '/owner/quotes' }
        ];
      case 'workshop':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: 'wrench', route: '/workshop/dashboard' },
          { id: 'requests', label: 'Service Requests', icon: 'file', route: '/workshop/requests' },
          { id: 'quotes', label: 'Submit Quotes', icon: 'dollar', route: '/workshop/quotes' },
          { id: 'jobs', label: 'Active Jobs', icon: 'clock', route: '/workshop/jobs' }
        ];
      case 'qa':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: 'check', route: '/qa/dashboard' },
          { id: 'verification', label: 'Verify Services', icon: 'check', route: '/qa/verification' },
          { id: 'reports', label: 'Reports', icon: 'file', route: '/qa/reports' },
          { id: 'workshops', label: 'Workshop Management', icon: 'wrench', route: '/qa/workshops' }
        ];
      default:
        return [];
    }
  }

  navigate(route: string): void {
    this.router.navigate([route]);
    if (window.innerWidth < 1024) {
      this.toggle.emit();
    }
  }

  isActive(route: string): boolean {
    return this.router.url === route;
  }

  closeSidebar(): void {
    this.toggle.emit();
  }
}

