import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../../core/services/auth.service';
import { User } from '../../../../core/models/user.model';

interface Job {
  id: number;
  vehicle: string;
  service: string;
  owner: string;
  startDate: string;
  progress: number;
}

@Component({
  selector: 'app-active-jobs',
  templateUrl: './active-jobs.component.html',
  styleUrls: ['./active-jobs.component.scss'],
    standalone: false
})
export class ActiveJobsComponent implements OnInit {
  user!: User;
  sidebarOpen = true;
  activeJobs: Job[] = [
    { id: 1, vehicle: '2020 Toyota Camry', service: 'Oil Change', owner: 'John Doe', startDate: '2024-01-15', progress: 75 },
    { id: 2, vehicle: '2019 Honda Civic', service: 'Brake Repair', owner: 'Jane Smith', startDate: '2024-01-14', progress: 40 }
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

  updateProgress(jobId: number): void {
    alert(`Update progress for job ${jobId}`);
  }

  viewDetails(jobId: number): void {
    alert(`View details for job ${jobId}`);
  }
}
