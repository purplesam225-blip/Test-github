export interface Item {
  id: number;
  type: 'lost' | 'found';
  title: string;
  description: string;
  location: string;
  date: string;
  contact: string;
  status: 'open' | 'resolved';
  created_at: string;
}
