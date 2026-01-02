export interface ServiceRequest {
  id: number;
  vehicleId: number;
  vehicle: string;
  service: string;
  description: string;
  status: 'Pending' | 'Quoted' | 'Approved' | 'In Progress' | 'Completed';
  urgency: 'Normal' | 'Urgent';
  date: string;
  workshop?: string;
  workshopId?: number;
  ownerId: number;
  createdAt?: Date;
}