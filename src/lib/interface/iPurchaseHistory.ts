export interface PayoutTransaction {
    transactionId: string;
    amount: number;
    userId:string;
    purchaseType: string;
    date: string | Date;
    username:string;
    firstName: string;
    lastName: string;
    
}

export interface PayoutTransactionsResponse {
    transactions: PayoutTransaction[];
    page: number;
    limit: number;
}
