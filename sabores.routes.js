const express = require('express');

const saboresController = require("../controllers/sabores.controller");
const validate = require("../middlewares/auth");

const { validaGerente } = require("../middlewares/validaCargo");
const { validaPizzaiolo } = require("../middlewares/validaCargo");
const { validaEntregador } = require("../middlewares/validaCargo");

const saboresRoutes = express.Router();

saboresRoutes.get('/sabores', validate, validaGerente, saboresController.listarsabores);
saboresRoutes.post('/cadastrar/sabor', validate, validaGerente, saboresController.cadastrarsabor);
saboresRoutes.put('/atualizar/sabor', validate, validaGerente, saboresController.atualizarsabor);
saboresRoutes.delete('/excluir/sabor', validate, validaGerente, saboresController.excluirsabor);

module.exports = saboresRoutes;
