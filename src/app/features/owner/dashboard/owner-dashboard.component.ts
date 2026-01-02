
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { VehicleService } from '../../../core/services/vehicle.service';
import { User } from '../../../core/models/user.model';
import { Vehicle } from '../../../core/models/vehicle.model';
import { ServiceRequest } from '../../../core/models/service-request.model';
import { ServiceRequestService } from '../../../core/services/service-request.service';

@Component({
  selector: 'app-owner-dashboard',
  templateUrl: './owner-dashboard.component.html',
  styleUrls: ['./owner-dashboard.component.scss'],
  standalone: false
})
export class OwnerDashboardComponent implements OnInit {
  user!: User;
  vehicles: Vehicle[] = [];
  requests: ServiceRequest[] = [];
  sidebarOpen = true;

  constructor(
    private authService: AuthService,
    private vehicleService: VehicleService,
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
    this.vehicleService.getVehicles().subscribe(vehicles => {
      this.vehicles = vehicles;
    });

    this.serviceRequestService.getRequests().subscribe(requests => {
      this.requests = requests;
    });
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }
}
