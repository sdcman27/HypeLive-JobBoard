
export interface IAgency {
  id?: string; // UUID for the agency
  name?: string; // Name of the agency
  username?: string; // Name of the agency

  avatar?: string; // URL to the agency's avatar
  location?: string; // Location of the agency
  status?:""|"open" | "closed"; // Status of the agency (restricted to 'open' or 'closed')
  createdAt?: string; // ISO timestamp when the agency was created
  updatedAt?: string; // ISO timestamp when the agency was last updated
}


export interface ICreateAgency {
  name: string;
  avatar: string;
  location?: string;
  status: string;
}
export interface IAgencyInvoice {
  id: string;
  userId: string;
  agencyId: string;
  grossAmount: string;
  creatorAmount: string;
  agencyAmount: string;
  platformAmount: string;
  description: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  username: string;
  amount: string;
  breakdown: {
    grossAmount: number;
    creatorAmount: number;
    agencyAmount: number;
    platformAmount: number;
  };
  invoiceId?: string,
  invoiceNumber?:string
}
export interface InvoiceItem {
  itemId: string;
  userId: string;
  username: string;
  agencyAmount: string;
}

export interface InvoiceDetailsResponse {
  invoiceId: string;
  agencyName:string;
  billingDate: string;
  totalAgencyAmount: string;
  invoiceNumber:number;
  items: InvoiceItem[];
}
export interface User {
  userId: string;
  username: string;
}

export interface UsersListResponse {
  users: User[];
}