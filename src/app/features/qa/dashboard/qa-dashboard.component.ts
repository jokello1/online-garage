import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { User } from '../../../core/models/user.model';

interface Verification {
  id: number;
  service: string;
  workshop: string;
  vehicle: string;
  time: string;
  status: string;
}

interface WorkshopPerformance {
  name: string;
  score: number;
}

@Component({
  selector: 'app-qa-dashboard',
  templateUrl: './qa-dashboard.component.html',
  styleUrls: ['./qa-dashboard.component.scss'],
  standalone: false
})
export class QaDashboardComponent implements OnInit {
  user!: User;
  sidebarOpen = true;
  recentVerifications: Verification[] = [
    { id: 1, service: 'Oil Change', workshop: 'AutoFix', vehicle: 'Toyota Camry', time: '2 hours ago', status: 'Approved' },
    { id: 2, service: 'Brake Repair', workshop: 'QuickService', vehicle: 'Honda Civic', time: '3 hours ago', status: 'Approved' },
    { id: 3, service: 'Engine Check', workshop: 'SpeedyFix', vehicle: 'Ford Focus', time: '5 hours ago', status: 'Approved' }
  ];

  workshopPerformance: WorkshopPerformance[] = [
    { name: 'AutoFix Workshop', score: 98 },
    { name: 'QuickService', score: 92 },
    { name: 'SpeedyFix', score: 87 }
  ];

  constructor(private authService: AuthService) {
    const currentUser = this.authService.currentUserValue;
    if (currentUser) {
      this.user = currentUser;
    }
  }

  ngOnInit(): void {}

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  getProgressColor(score: number): string {
    return score >= 90 ? 'bg-green-600' : 'bg-yellow-600';
  }
}

