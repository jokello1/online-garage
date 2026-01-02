import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ServiceRequestService } from '../../../core/services/service-request.service';
import { User } from '../../../core/models/user.model';
import { ServiceRequest } from '../../../core/models/service-request.model';

@Component({
  selector: 'app-workshop-requests',
  templateUrl: './workshop-requests.component.html',
  styleUrls: ['./workshop-requests.component.scss'],
  standalone: false
})
export class WorkshopRequestsComponent implements OnInit {
  user!: User;
  sidebarOpen = true;
  serviceRequests: ServiceRequest[] = [];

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
    this.serviceRequestService.getRequests().subscribe(requests => {
      this.serviceRequests = requests;
    });
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  submitQuote(requestId: number): void {
    this.router.navigate(['/workshop/quotes'], { queryParams: { requestId } });
  }
}
