import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ServiceRequest } from '../models/service-request.model';

@Injectable({
  providedIn: 'root'
})
export class ServiceRequestService {
  private requestsSubject = new BehaviorSubject<ServiceRequest[]>([
    { 
      id: 1, 
      vehicleId: 1, 
      vehicle: 'Toyota Camry', 
      service: 'Oil Change', 
      description: 'Regular maintenance',
      status: 'Pending', 
      urgency: 'Normal',
      date: '2024-01-15', 
      workshop: 'AutoFix',
      ownerId: 1
    },
    { 
      id: 2, 
      vehicleId: 2, 
      vehicle: 'Honda Civic', 
      service: 'Brake Repair', 
      description: 'Brake pads worn out',
      status: 'Quoted', 
      urgency: 'Urgent',
      date: '2024-01-14', 
      workshop: 'QuickService',
      ownerId: 1
    }
  ]);

  public requests$ = this.requestsSubject.asObservable();

  getRequests(): Observable<ServiceRequest[]> {
    return this.requests$;
  }

  addRequest(request: Omit<ServiceRequest, 'id'>): void {
    const requests = this.requestsSubject.value;
    const newRequest: ServiceRequest = {
      ...request,
      id: requests.length + 1
    };
    this.requestsSubject.next([...requests, newRequest]);
  }
}
