const loginController = require('..controller/login');

const express = require('express');

const loginRoutes = express.Router();

constRoutes.post('/login', loginController.Login);
loginRoutes.post('/cadastrar', loginController.cadastrarusuario);

module.exports = loginRoutes;
