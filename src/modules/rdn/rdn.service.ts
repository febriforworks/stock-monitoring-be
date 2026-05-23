import { RdnRepository } from './rdn.repository';
import { CreateRdnInput, UpdateRdnInput } from './rdn.types';

export class RdnService {
    private repository: RdnRepository;

    constructor() {
        this.repository = new RdnRepository();
    }

    async getAllRdns() {
        return this.repository.findAll();
    }

    async createRdn(data: CreateRdnInput) {
        return this.repository.create(data);
    }

    async updateRdn(data: UpdateRdnInput) {
        return this.repository.update(data);
    }

    async deleteRdn(id: string) {
        return this.repository.delete(id);
    }
}
