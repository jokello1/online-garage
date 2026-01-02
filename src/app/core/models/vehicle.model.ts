export interface Vehicle {
  id: number;
  make: string;
  model: string;
  year: number;
  plate: string;
  status: 'Active' | 'In Service' | 'Inactive';
  ownerId: number;
  vin?: string;
  mileage?: number;
  createdAt?: Date;
}