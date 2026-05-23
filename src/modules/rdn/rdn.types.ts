export interface CreateRdnInput {
    name: string;
    buyFee: number;
    sellFee: number;
}

export interface UpdateRdnInput extends Partial<CreateRdnInput> {
    id: string;
}
