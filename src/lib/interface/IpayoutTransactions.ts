export interface Payout {
    amount: number;
    currency: string;
    date: string | Date; 
    firstName: string;
    lastName: string;
    payoutId: string;
    payoutMethod: string;
    status: string; 
    userId: string;
    username: string;
    startDate: string | Date;
    endDate: string | Date;
    limit:number;
    sortBy: string;
    sortOrder: string;
    transactionId: string;
    purchaseType: string
  }
  