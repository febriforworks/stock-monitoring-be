export interface CreateStockInput {
    tradeDate: string;
    stockCode: string;
    lot: number;
    avgBuy: number;
    avgSell: number;
    percentage: number;
    note?: string;
    rdnId: string;
}

export interface UpdateStockInput extends Partial<CreateStockInput> {
    id: string;
}