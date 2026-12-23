import RegistrarUsuario from '@/core/usuario/service/RegistrarUsuario';
import Erros from '@/core/shared/Erros';
import { Express } from 'express';
import LoginUsuario from '@/core/usuario/service/LoginUsuario';
import ProvedorJwt from './ProvedorJwt';
import UsuarioMiddleware from './UsuarioMiddleware';

export default class LoginUsuarioController {
    constructor(
        servidor: Express,
        casoDeUso: LoginUsuario
    ) {
        servidor.post('/api/usuarios/login', async (req, resp) => {
            try {
                const usuario = await casoDeUso.executar({
                    email: req.body.email,
                    senha: req.body.senha
                })
                const provedorJwt = new ProvedorJwt(process.env.JWT_SECRET!)
                const token = provedorJwt.gerar(usuario)

                resp.status(200).send(token)
            } catch (error: any) {
                resp.status(400).send(error.message)
                return
            }
        })
    }
}