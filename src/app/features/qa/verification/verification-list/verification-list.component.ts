import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../../core/services/auth.service';
import { User } from '../../../../core/models/user.model';

interface PendingService {
  id: number;
  vehicle: string;
  service: string;
  workshop: string;
  completedDate: string;
  owner: string;
  documents: string[];
  notes: string;
}

@Component({
  selector: 'app-verification-list',
  templateUrl: './verification-list.component.html',
  styleUrls: ['./verification-list.component.scss'],
  standalone: false
})
export class VerificationListComponent implements OnInit {
  user!: User;
  sidebarOpen = true;
  pendingServices: PendingService[] = [
    { 
      id: 1, 
      vehicle: '2020 Toyota Camry', 
      service: 'Oil Change', 
      workshop: 'AutoFix', 
      completedDate: '2024-01-15', 
      owner: 'John Doe',
      documents: ['Invoice.pdf', 'Photos.zip'],
      notes: ''
    },
    { 
      id: 2, 
      vehicle: '2019 Honda Civic', 
      service: 'Brake Repair', 
      workshop: 'QuickService', 
      completedDate: '2024-01-15', 
      owner: 'Jane Smith',
      documents: ['Invoice.pdf', 'Before-After.jpg'],
      notes: ''
    },
    { 
      id: 3, 
      vehicle: '2021 Ford Focus', 
      service: 'Engine Diagnostic', 
      workshop: 'SpeedyFix', 
      completedDate: '2024-01-14', 
      owner: 'Bob Wilson',
      documents: ['Diagnostic-Report.pdf'],
      notes: ''
    }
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

  approveService(serviceId: number): void {
    const service = this.pendingServices.find(s => s.id === serviceId);
    if (service) {
      alert(`Service approved for ${service.vehicle}`);
      this.pendingServices = this.pendingServices.filter(s => s.id !== serviceId);
    }
  }

  requestRevision(serviceId: number): void {
    const service = this.pendingServices.find(s => s.id === serviceId);
    if (service && service.notes.trim()) {
      alert(`Revision requested for ${service.vehicle} with notes: ${service.notes}`);
      this.pendingServices = this.pendingServices.filter(s => s.id !== serviceId);
    } else {
      alert('Please add notes for the revision request');
    }
  }

  viewDetails(serviceId: number): void {
    alert(`View details for service ${serviceId}`);
  }

  downloadDocument(doc: string): void {
    alert(`Downloading ${doc}`);
  }

  updateNotes(serviceId: number, notes: string): void {
    const service = this.pendingServices.find(s => s.id === serviceId);
    if (service) {
      service.notes = notes;
    }
  }
}

