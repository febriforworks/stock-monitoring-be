import { StockRepository } from './stock.repository';
import { RdnRepository } from '../rdn/rdn.repository';
import { CreateStockInput, UpdateStockInput } from './stock.types';

export class StockService {
    private repository: StockRepository;
    private rdnRepository: RdnRepository;

    constructor() {
        this.repository = new StockRepository();
        this.rdnRepository = new RdnRepository();
    }

    async getAllStocks() {
        return this.repository.findAll();
    }

    private async calculateNetPercentage(rdnId: string, avgBuy: number, avgSell: number): Promise<number> {
        const rdn = await this.rdnRepository.findById(rdnId);
        if (!rdn) throw new Error("RDN tidak ditemukan");

        const buyFeePct = Number(rdn.buyFee) / 100;
        const sellFeePct = Number(rdn.sellFee) / 100;

        const netBuy = avgBuy * (1 + buyFeePct);
        const netSell = avgSell * (1 - sellFeePct);
        
        return netBuy > 0 ? ((netSell - netBuy) / netBuy) * 100 : 0;
    }

    async createStock(data: CreateStockInput) {
        data.percentage = await this.calculateNetPercentage(data.rdnId, data.avgBuy, data.avgSell);
        return this.repository.create(data);
    }

    async updateStock(data: UpdateStockInput) {
        if (data.rdnId && data.avgBuy !== undefined && data.avgSell !== undefined) {
            data.percentage = await this.calculateNetPercentage(data.rdnId, data.avgBuy, data.avgSell);
        } else if (data.avgBuy !== undefined && data.avgSell !== undefined) {
            // Jika rdnId tidak dikirim tapi buy/sell diupdate, kita butuh rdnId dari data lama.
            // Untuk simplicity, asumsikan rdnId wajib dikirim saat update harga.
            if (!data.rdnId) throw new Error("rdnId wajib disertakan saat mengubah harga");
            data.percentage = await this.calculateNetPercentage(data.rdnId, data.avgBuy, data.avgSell);
        }
        return this.repository.update(data);
    }

    async deleteStock(id: string) {
        return this.repository.delete(id);
    }
}
