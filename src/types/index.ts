export interface Transaction {
  id: string;
  type: 'Payment' | 'Credit';
  name: string;
  description: string;
  amount: number;
  date: string;
  pending: boolean;
  authorizedUser: string | null;
  category: string;
  iconBg: string;
  cashbackPercent: number | null;
}
