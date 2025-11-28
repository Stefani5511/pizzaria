const clientesController = require("../controllers/clientes.controller");
const validate = require("../middlewares/auth");

const { validaGerente } = require("../middlewares/validaCargo");
const { validaPizzaiolo } = require("../middlewares/validaCargo");
const { validaEntregador } = require("../middlewares/validaCargo");

const clientesRoutes = express.Router();

clientesRoutes.get('/clientes', validate, validaGerente, clientesController.listarclientes);
clientesRoutes.post('/cadastrar/cliente', validate, validaGerente, clientesController.cadastrarcliente);
clientesRoutes.put('/atualizar/cliente', validate, validaGerente, clientesController.atualizarcliente);
clientesRoutes.delete('/excluir/cliente', validate, validaGerente, clientesController.excluircliente);

module.exports = clientesRoutes;
