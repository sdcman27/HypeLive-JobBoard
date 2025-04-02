interface ICoinPurchases {
    totalTransactions: number;
    totalCoins: number;
}

interface ISalesByPack {
    packName: string;
    quantity: number;
    revenue: number;
}

interface ISalesDetails {
    totalRevenue: number;
    salesByPack: ISalesByPack[];
}

interface IReport {
    totalUsers: number;
    totalDownloads: number;
    coinPurchases: ICoinPurchases;
    totalStreamHours: number;
    salesDetails: ISalesDetails;
}
