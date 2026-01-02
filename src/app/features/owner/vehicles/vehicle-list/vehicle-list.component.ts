
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { VehicleService } from '../../../../core/services/vehicle.service';
import { User } from '../../../../core/models/user.model';
import { Vehicle } from '../../../../core/models/vehicle.model';

@Component({
  selector: 'app-vehicle-list',
  templateUrl: './vehicle-list.component.html',
  styleUrls: ['./vehicle-list.component.scss'],
  standalone: false
})
export class VehicleListComponent implements OnInit {
  user!: User;
  vehicles: Vehicle[] = [];
  sidebarOpen = true;
  showVehicleForm = false;

  constructor(
    private authService: AuthService,
    private vehicleService: VehicleService,
    private router: Router
  ) {
    const currentUser = this.authService.currentUserValue;
    if (currentUser) {
      this.user = currentUser;
    }
  }

  ngOnInit(): void {
    this.vehicleService.getVehicles().subscribe(vehicles => {
      this.vehicles = vehicles;
    });
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  openVehicleForm(): void {
    this.showVehicleForm = true;
  }

  closeVehicleForm(): void {
    this.showVehicleForm = false;
  }
}