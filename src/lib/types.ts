export type SortDir = 'asc' | 'desc';

export type ApiResponse<T> = { ok: boolean; data?: T; error?: string };

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: string;
  plan: string;
  avatar: string;
  joinedAt: string;
}

export interface ShopifyStore {
  id: string;
  ownerUserId: string;
  name: string;
  shopifyDomain: string;
  planStatus: 'Free' | 'Trial' | 'Paid' | 'Cancelled';
  createdAt: string;
  updatedAt: string;
}

export interface Customer {
  id: string;
  storeId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  storeId: string;
  name: string;
  sku: string;
  price: number;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export type TriageItemStatus = 'Pending Review' | 'Approved' | 'Rejected' | 'Closed' | 'Escalated' | 'Refunded';
export type TriageItemPriority = 'High' | 'Medium' | 'Low';
export type ReturnReason = 'Damaged' | 'Wrong Item' | 'Too Large' | 'Too Small' | 'Changed Mind' | 'Defective' | 'Other';
export type ReturnResolution = 'Full Refund' | 'Partial Refund' | 'Store Credit' | 'Exchange' | 'Repair' | 'No Resolution';


export interface TriageItem {
  id: string;
  storeId: string;
  customerId: string;
  customerName: string; // Denormalized for mock data display convenience
  orderId: string;
  productId: string;
  productName: string; // Denormalized for mock data display convenience
  quantity: number;
  returnReason: ReturnReason;
  requestedDate: string; // ISO date string
  status: TriageItemStatus;
  priority: TriageItemPriority;
  resolution: ReturnResolution | null;
  notes?: string;
  refundAmount: number;
  returnReceivedDate?: string; // ISO date string
  processedDate?: string; // ISO date string
  createdAt: string;
  updatedAt: string;
}