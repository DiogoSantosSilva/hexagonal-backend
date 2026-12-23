import RegistrarUsuario from '@/core/usuario/service/RegistrarUsuario';
import Erros from '@/core/shared/Erros';
import { Express } from 'express';
import ProvedorJwt from './ProvedorJwt';
import ObterProdutoPorId from '@/core/produto/service/ObterProdutoPorId';

export default class ObterProdutoPorIdController {
    constructor(
        servidor: Express,
        casoDeUso: ObterProdutoPorId,
        ...middlewares: any[]
    ) {
        servidor.get('/api/produtos/:id', ...middlewares, async (req, resp) => {
            try {
                const produto = await casoDeUso.executar({
                    produtoId: (req.params as any).id,
                    usuario: (req as any).usuario
                })

                resp.status(200).send(produto)
            } catch (error: any) {
                resp.status(400).send(error.message)
                return
            }
        })
    }
}