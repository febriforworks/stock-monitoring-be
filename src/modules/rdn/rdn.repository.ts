import prisma from '../../config/db';
import { CreateRdnInput, UpdateRdnInput } from './rdn.types';

export class RdnRepository {
    async findAll() {
        return prisma.rdn.findMany({
            orderBy: { createdAt: 'asc' },
        });
    }

    async findById(id: string) {
        return prisma.rdn.findUnique({
            where: { id },
        });
    }

    async create(data: CreateRdnInput) {
        return prisma.rdn.create({
            data: {
                name: data.name,
                buyFee: data.buyFee,
                sellFee: data.sellFee,
            },
        });
    }

    async update(data: UpdateRdnInput) {
        const { id, ...updateData } = data;
        return prisma.rdn.update({
            where: { id },
            data: updateData,
        });
    }

    async delete(id: string) {
        return prisma.rdn.delete({
            where: { id },
        });
    }
}
