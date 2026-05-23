import prisma from '../../config/db';
import { CreateStockInput, UpdateStockInput } from './stock.types';

export class StockRepository {
    async findAll() {
        return prisma.stockEntry.findMany({
            orderBy: { tradeDate: 'desc' },
            include: { rdn: true }
        });
    }

    async create(data: CreateStockInput) {
        return prisma.stockEntry.create({
            data: {
                tradeDate: new Date(data.tradeDate),
                stockCode: data.stockCode,
                lot: data.lot,
                avgBuy: data.avgBuy,
                avgSell: data.avgSell,
                percentage: data.percentage,
                note: data.note,
                rdnId: data.rdnId,
            },
        });
    }

    async update(data: UpdateStockInput) {
        const { id, ...updateData } = data;
        const mappedData: any = { ...updateData };
        if (updateData.tradeDate) mappedData.tradeDate = new Date(updateData.tradeDate);
        return prisma.stockEntry.update({
            where: { id },
            data: mappedData,
        });
    }
    async delete(id: string) {
        return prisma.stockEntry.delete({
            where: { id },
        });
    }
}
