require("dotenv").config();
const express = require('express');
const app = express();
const port = 3000;

const clientesRoutes = require('./src/routes/cliente');
const saboresRoutes = require('./src/routes/sabor');

app.use(express.json());

app.use(clientesRoutes);
app.use(saboresRoutes);

app.listen(port, () => {
    console.log('Servidor Online na porta 3000 ' + port);
});