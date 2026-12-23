import jwt from 'jsonwebtoken'

export default class ProvedorJwt {
    constructor(private segredo: string) {}


    gerar(dados: string | object): string {

        // Implementação para gerar um token JWT
        return jwt.sign(dados, this.segredo, { expiresIn: '1h' });
    }

    obter(token: string): string | object {
        return jwt.verify(token, this.segredo);
    }
}