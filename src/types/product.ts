export type WarrantyPeriod = '6M' | '1Y' | '2Y' | 'custom';

export type Product = {
  id: string;
  name: string;
  category: string;
  defaultPrice: number;
  gst?: number;
  warrantyPeriod: WarrantyPeriod;
  customWarrantyMonths?: number;
  description?: string;
  isFrequentlyUsed: boolean;
  dateAdded: Date;
}; 