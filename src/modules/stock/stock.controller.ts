import { Request, Response } from 'express';
import { StockService } from './stock.service';
import { sendSuccess, sendError } from '../../utils/response';

export class StockController {
    private service: StockService;

    constructor() {
        this.service = new StockService();
    }

    // Gunakan arrow function agar konteks 'this' tidak hilang saat dijadikan callback route
    getAllStocks = async (req: Request, res: Response) => {
        try {
            const stocks = await this.service.getAllStocks();
            return sendSuccess(res, stocks, 'Berhasil mengambil data saham');
        } catch (error: any) {
            return sendError(res, error.message);
        }
    };

    createStock = async (req: Request, res: Response) => {
        try {
            // (Opsional) Validasi Zod seharusnya dipanggil di middleware sebelum masuk ke sini
            const stock = await this.service.createStock(req.body);
            return sendSuccess(res, stock, 'Berhasil menambahkan saham', 201);
        } catch (error: any) {
            return sendError(res, error.message);
        }
    };

    updateStock = async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            const stock = await this.service.updateStock({ id, ...req.body });
            return sendSuccess(res, stock, 'Berhasil mengubah data');
        } catch (error: any) {
            return sendError(res, error.message);
        }
    };

    deleteStock = async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            if (!id || Array.isArray(id)) {
                return sendError(res, 'ID tidak valid');
            }
            await this.service.deleteStock(id);
            return sendSuccess(res, null, 'Berhasil menghapus data');
        } catch (error: any) {
            return sendError(res, error.message);
        }
    };
}
