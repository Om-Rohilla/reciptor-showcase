export type PaymentDetails = {
  cardNumber: string;
  cardHolderName: string;
  expiryDate: string;
  cvv: string;
  type: 'credit' | 'debit';
  cardType?: string;
  lastFour?: string;
};

export type BillingInfo = {
  nextBillingDate: Date | string;
  amount: number;
  paymentMethod: PaymentDetails;
};

export type SubscriptionPlan = {
  id: string;
  name: string;
  price: number;
  period: 'monthly' | 'yearly';
  features: Array<string | { name: string }>;
  isActive?: boolean;
  currency?: string;
  interval?: string;
  status?: SubscriptionStatus;
  isBestValue?: boolean;
};

export type SubscriptionStatus = 'active' | 'cancelled' | 'expired' | 'trial';

export type Plan = SubscriptionPlan;

export type UsageMetrics = {
  receiptsUsed: number;
  receiptsLimit: number;
  warrantiesActive: number;
  warrantiesLimit: number;
  storageUsed: number;
  storageLimit: number;
  receipts: {
    used: number;
    total: number;
  };
  warranties?: {
    used: number;
    total: number;
  };
  storage: {
    used: number;
    total: number;
  };
};

export type MonthlyUsage = {
  month: string;
  receipts: number;
  warranties: number;
  receiptsProcessed?: number;
  warrantiesClaimed?: number;
  warrantiesAdded?: number;
  aiAssists?: number;
};

