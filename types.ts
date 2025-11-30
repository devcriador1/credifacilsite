export enum PaymentFrequency {
  DAILY = 'Diário',
  WEEKLY = 'Semanal',
  MONTHLY = 'Mensal',
  MONTHLY_CREDIT = 'Cartão'
}

export interface LoanSimulation {
  amount: number;
  installments: number;
  frequency: PaymentFrequency;
  interestRate: number; // Monthly percentage representation
  totalToPay: number;
  installmentValue: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}