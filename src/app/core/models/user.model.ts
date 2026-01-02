export interface User {
  id: number;
  email: string;
  name: string;
  role: 'owner' | 'workshop' | 'qa';
  phone?: string;
  createdAt?: Date;
}