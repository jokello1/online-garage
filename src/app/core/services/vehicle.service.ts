import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Vehicle } from '../models/vehicle.model';

@Injectable({
  providedIn: 'root'
})
export class VehicleService {
  private vehiclesSubject = new BehaviorSubject<Vehicle[]>([
    { id: 1, make: 'Toyota', model: 'Camry', year: 2020, plate: 'ABC-123', status: 'Active', ownerId: 1 },
    { id: 2, make: 'Honda', model: 'Civic', year: 2019, plate: 'XYZ-789', status: 'In Service', ownerId: 1 }
  ]);

  public vehicles$ = this.vehiclesSubject.asObservable();

  getVehicles(): Observable<Vehicle[]> {
    return this.vehicles$;
  }

  addVehicle(vehicle: Omit<Vehicle, 'id'>): void {
    const vehicles = this.vehiclesSubject.value;
    const newVehicle: Vehicle = {
      ...vehicle,
      id: vehicles.length + 1
    };
    this.vehiclesSubject.next([...vehicles, newVehicle]);
  }

  updateVehicle(id: number, vehicle: Partial<Vehicle>): void {
    const vehicles = this.vehiclesSubject.value;
    const index = vehicles.findIndex(v => v.id === id);
    if (index !== -1) {
      vehicles[index] = { ...vehicles[index], ...vehicle };
      this.vehiclesSubject.next([...vehicles]);
    }
  }

  deleteVehicle(id: number): void {
    const vehicles = this.vehiclesSubject.value.filter(v => v.id !== id);
    this.vehiclesSubject.next(vehicles);
  }
}
