import { Request, Response } from 'express';
import { RdnService } from './rdn.service';
import { sendSuccess, sendError } from '../../utils/response';

export class RdnController {
    private service: RdnService;

    constructor() {
        this.service = new RdnService();
    }

    getAllRdns = async (req: Request, res: Response) => {
        try {
            const rdns = await this.service.getAllRdns();
            return sendSuccess(res, rdns, 'Berhasil mengambil data RDN');
        } catch (error: any) {
            return sendError(res, error.message);
        }
    };

    createRdn = async (req: Request, res: Response) => {
        try {
            const rdn = await this.service.createRdn(req.body);
            return sendSuccess(res, rdn, 'Berhasil menambahkan RDN', 201);
        } catch (error: any) {
            return sendError(res, error.message);
        }
    };

    updateRdn = async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            const rdn = await this.service.updateRdn({ id: id as string, ...req.body });
            return sendSuccess(res, rdn, 'Berhasil mengubah RDN');
        } catch (error: any) {
            return sendError(res, error.message);
        }
    };

    deleteRdn = async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            await this.service.deleteRdn(id as string);
            return sendSuccess(res, null, 'Berhasil menghapus RDN');
        } catch (error: any) {
            return sendError(res, error.message);
        }
    };
}
