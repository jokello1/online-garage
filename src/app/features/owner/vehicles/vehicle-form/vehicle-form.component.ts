
import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VehicleService } from '../../../../core/services/vehicle.service';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-vehicle-form',
  templateUrl: './vehicle-form.component.html',
  styleUrls: ['./vehicle-form.component.scss'],
  standalone: false
})
export class VehicleFormComponent {
  @Output() close = new EventEmitter<void>();
  vehicleForm: FormGroup;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private vehicleService: VehicleService,
    private authService: AuthService
  ) {
    this.vehicleForm = this.fb.group({
      make: ['', Validators.required],
      model: ['', Validators.required],
      year: ['', [Validators.required, Validators.min(1900), Validators.max(2025)]],
      plate: ['', Validators.required]
    });
  }

  get f() { return this.vehicleForm.controls; }

  onSubmit(): void {
    this.submitted = true;

    if (this.vehicleForm.invalid) {
      return;
    }

    const currentUser = this.authService.currentUserValue;
    if (currentUser) {
      this.vehicleService.addVehicle({
        ...this.vehicleForm.value,
        status: 'Active',
        ownerId: currentUser.id
      });
      this.close.emit();
    }
  }

  onClose(): void {
    this.close.emit();
  }
}

