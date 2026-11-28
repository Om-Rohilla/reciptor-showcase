import { Receipt } from './receipt';

export type WarrantyClaimStatus = 'pending' | 'approved' | 'rejected';

export type WarrantyClaim = {
  id: string;
  receipt: Receipt;
  issueDescription: string;
  status: WarrantyClaimStatus;
  timeline: {
    date: Date;
    status: WarrantyClaimStatus;
    comment?: string;
  }[];
  comments?: {
    id: string;
    date: Date;
    author: 'customer' | 'retailer';
    message: string;
  }[];
}; 