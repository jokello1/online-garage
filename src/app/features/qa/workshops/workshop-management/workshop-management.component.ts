import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../../core/services/auth.service';
import { User } from '../../../../core/models/user.model';

interface Workshop {
  id: number;
  name: string;
  location: string;
  rating: number;
  services: number;
  score: number;
}

@Component({
  selector: 'app-workshop-management',
  templateUrl: './workshop-management.component.html',
  styleUrls: ['./workshop-management.component.scss'],
  standalone: false
})
export class WorkshopManagementComponent implements OnInit {
  user!: User;
  sidebarOpen = true;
  workshops: Workshop[] = [
    { id: 1, name: 'AutoFix Workshop', location: 'Nairobi', rating: 4.8, services: 156, score: 98 },
    { id: 2, name: 'QuickService', location: 'Mombasa', rating: 4.6, services: 142, score: 92 },
    { id: 3, name: 'SpeedyFix', location: 'Kisumu', rating: 4.3, services: 98, score: 87 }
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

  addWorkshop(): void {
    alert('Add new workshop');
  }

  viewDetails(workshopId: number): void {
    alert(`View details for workshop ${workshopId}`);
  }

  editWorkshop(workshopId: number): void {
    alert(`Edit workshop ${workshopId}`);
  }

  getScoreColor(score: number): string {
    return score >= 90 ? 'text-green-600' : 'text-yellow-600';
  }

  getProgressColor(score: number): string {
    return score >= 90 ? 'bg-green-600' : 'bg-yellow-600';
  }
}
