import RegistrarUsuario from '@/core/usuario/service/RegistrarUsuario';
import Erros from '@/core/shared/Erros';
import { Express } from 'express';

export default class RegistrarUsuarioController {
    constructor(
        servidor: Express,
        casoDeUso: RegistrarUsuario 
    ) {
        servidor.post('/api/usuarios/registrar', async (req, resp) => {
            try {
                await casoDeUso.executar({
                    nome: req.body.nome,
                    email: req.body.email,
                    senha: req.body.senha
                })
                resp.status(201).send()
            } catch (error: unknown) {
                if (
                    error instanceof Error &&
                    error.message === Erros.USUARIO_JA_EXISTE
                ) {
                    resp.status(409).send(error.message)
                    return
                }

                console.error('Erro ao registrar usuário:', error)
                resp.status(500).send('Erro interno ao registrar usuário')
            }
        })
    }
}