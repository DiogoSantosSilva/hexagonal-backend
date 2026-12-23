import express from 'express'
import RegistrarUsuario from './core/usuario/service/RegistrarUsuario'
import RepositorioUsuarioPg from './external/db/RepositorioUsuarioPg'
import SenhaCripto from './external/auth/SenhaCripto'
import RegistrarUsuarioController from './external/api/RegistrarUsuarioController'
import LoginUsuario from './core/usuario/service/LoginUsuario'
import LoginUsuarioController from './external/api/LoginUsuarioController'
import RepositorioProdutoPg from './external/db/RepositorioProdutoPg'
import ObterProdutoPorId from './core/produto/service/ObterProdutoPorId'
import ObterProdutoPorIdController from './external/api/ObterProdutoPorIdController'
import UsuarioMiddleware from './external/api/UsuarioMiddleware'

const app = express()
const port = process.env.PORT || 4000

app.use(express.json())
app.use(express.urlencoded({ extended: true }))


app.listen(port, () => {
  console.log(`Server is running on port ${port}`)
})

const repositorioUsuario = new RepositorioUsuarioPg()
const provedorCripto = new SenhaCripto()
const registrarUsuario = new RegistrarUsuario(
  repositorioUsuario,
  provedorCripto
)
const loginUsuario = new LoginUsuario(
  repositorioUsuario,
  provedorCripto
)

const obterProdutoPorId = new ObterProdutoPorId(
  new RepositorioProdutoPg()
)

const usuarioMiddleware = UsuarioMiddleware(repositorioUsuario)

new RegistrarUsuarioController(app, registrarUsuario)
new LoginUsuarioController(app, loginUsuario)
new ObterProdutoPorIdController(app, obterProdutoPorId, usuarioMiddleware)