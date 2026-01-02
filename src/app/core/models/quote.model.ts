export interface Quote {
  id: number;
  requestId: number;
  request: string;
  workshop: string;
  workshopId: number;
  amount: number;
  description: string;
  estimatedTime: string;
  status: 'Pending Review' | 'Accepted' | 'Declined';
  date: string;
  documents?: string[];
  createdAt?: Date;
}