import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ServiceRequestService } from '../../../core/services/service-request.service';
import { User } from '../../../core/models/user.model';
import { ServiceRequest } from '../../../core/models/service-request.model';

@Component({
  selector: 'app-workshop-dashboard',
  templateUrl: './workshop-dashboard.component.html',
  styleUrls: ['./workshop-dashboard.component.scss'],
  standalone: false
})
export class WorkshopDashboardComponent implements OnInit {
  user!: User;
  sidebarOpen = true;
  recentRequests: ServiceRequest[] = [];

  constructor(
    private authService: AuthService,
    private serviceRequestService: ServiceRequestService,
    private router: Router
  ) {
    const currentUser = this.authService.currentUserValue;
    if (currentUser) {
      this.user = currentUser;
    }
  }

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.serviceRequestService.getRequests().subscribe(requests => {
      this.recentRequests = requests.slice(0, 3);
    });
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  navigateToQuote(requestId: number): void {
    this.router.navigate(['/workshop/quotes'], { queryParams: { requestId } });
  }
}
