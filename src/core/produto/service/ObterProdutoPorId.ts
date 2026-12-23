import CasoDeUso from "@/core/shared/CasoDeUso";
import Produto from "../model/Produto";
import RepositorioProduto from "./RepositorioProduto";
import Usuario from "@/core/usuario/model/Usuario";


export type Entrada = {
    produtoId: string;
    usuario: Usuario;
}


export default class ObterProdutoPorId implements CasoDeUso<Entrada, Produto> {
    constructor(
        private repositorio: RepositorioProduto,
    ) {}


    async executar(entrada: Entrada): Promise<Produto> {

        const produtoExistente = await this.repositorio.buscarPorId(entrada.produtoId);

        if (!produtoExistente) {
            throw new Error("Produto não encontrado");
        }

        return { ...produtoExistente, consultadoPor: entrada.usuario.email };
    }
}