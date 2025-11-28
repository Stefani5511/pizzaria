const db = require("../data/connection");
const jsonwebtoken = require("jsonwebtoken");
const crypto = require('node:crypto');

const db = require("../data/connection");

const listarclientes = async (req, res) => {
    const lista = await db.query("SELECT * FROM cliente");
    res.status(200).send(lista[0]).end();
};

const cadastrarcliente = async (req, res) => {
    const { nome, telefone, endereco } = req.body;

    const novo = await db.query(
        "INSERT INTO cliente VALUES (DEFAULT, ?, ?, ?)",
        [nome, telefone, endereco]
    );

    res.send({
        id: novo[0].insertId,
        nome,
        telefone,
        endereco
    }).end();

};

const atualizarcliente = async (req, res) => {
    const { id, nome, telefone, endereco } = req.body;

    try {
        const upd = await db.query(
            "UPDATE cliente SET nome = ?, telefone = ?, endereco = ? WHERE id = ?",
            [nome, telefone, endereco, id]
        );
                
        const info = { msg: "" };

        if (upd[0].affectedRows === 1) {
            info.msg = "Cliente atualizado";
        } else {
            info.msg = "Cliente não encontrado";
        }

        res.send(info).end();
    } catch (error) {
        res.status(400).send(error).end();
    }
};

const excluircliente = async (req, res) => {
    const { id } = req.body;

    try {
        const del = await db.query("DELETE FROM cliente WHERE id = ?", [id]);

        const info = { msg: "" };

        if (del[0].affectedRows === 1) {
            info.msg = "Cliente removido";
        } else {
            info.msg = "Cliente não encontrado";
        }

        res.send(info).end();
    } catch (error) {
        res.status(400).send(error).end();
    }
};

module.exports = {
    listarclientes,
    cadastrarcliente,
    atualizarcliente,
    excluircliente
};
