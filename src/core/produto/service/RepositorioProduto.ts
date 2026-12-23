import Produto from "../model/Produto";

export default interface RepositorioProduto {
    buscarPorId(id: string): Promise<Produto | null>
}
