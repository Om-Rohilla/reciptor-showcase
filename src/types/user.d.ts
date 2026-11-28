export interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'retailer';
  phone?: string;
  address?: UserAddress;
  preferences?: UserPreferences;
}

export interface UserAddress {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface UserPreferences {
  notifications: boolean;
  emailUpdates: boolean;
  theme: 'light' | 'dark' | 'system';
}

export interface UserStats {
  totalReceipts: number;
  totalSaved: number;
  lastActivity: string;
}
