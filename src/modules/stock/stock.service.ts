import { StockRepository } from './stock.repository';
import { CreateStockInput, UpdateStockInput } from './stock.types';

export class StockService {
    private repository: StockRepository;

    constructor() {
        this.repository = new StockRepository();
    }

    async getAllStocks() {
        return this.repository.findAll();
    }

    async createStock(data: CreateStockInput) {
        return this.repository.create(data);
    }

    async updateStock(data: UpdateStockInput) {
        return this.repository.update(data);
    }

    async deleteStock(id: string) {
        return this.repository.delete(id);
    }
}
