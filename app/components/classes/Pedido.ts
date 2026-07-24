import { Status } from "../enums/Status";

export default class Pedido {
    id?: number;
    cliente?: string;
    produto?: string;
    valor?: number;
    status?: Status;
    dataCriacao?: Date

    constructor()
    constructor(cliente: string, produto: string, valor: number)
    constructor(cliente?: string, produto?: string, valor?: number){
        this.cliente = cliente ?? ""
        this.produto = produto ?? ""
        this.valor = valor ?? 0
    }
}