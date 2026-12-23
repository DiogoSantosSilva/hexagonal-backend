import Produto from "@/core/produto/model/Produto"
import db from "./db"

export default class RepositorioProdutoPg {

    async buscarPorId(
        id: string
    ): Promise<Produto | null> {
        const produto = await db.oneOrNone(
            "select * from produtos where id = $1",
            [id]
        )
        if (!produto) return null
        return produto
    }
}
