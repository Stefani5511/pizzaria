const db = require("../data/connection");

const listarsabores = async (req, res) => {
    const lista = await db.query("SELECT * FROM sabor");
    res.status(200).send(lista[0]).end();
};

const cadastrarsabor = async (req, res) => {
    const { nome, preco } = req.body;

    const novo = await db.query(
        "INSERT INTO sabor VALUES (DEFAULT, ?, ?)",
        [nome, preco]
    );

    res.send({
        id: novo[0].insertId,
        nome,
        preco
    }).end();
};

const atualizarsabor = async (req, res) => {
    const { id, nome, preco } = req.body;

    try {
        const upd = await db.query(
            "UPDATE sabor SET nome = ?, preco = ? WHERE id = ?",
            [nome, preco, id]
        );

        const info = { msg: "" };

        if (upd[0].affectedRows === 1) {
            info.msg = "Sabor atualizado";
        } else {
            info.msg = "Sabor não encontrado";
        }

        res.send(info).end();
    } catch (error) {
        res.status(400).send(error).end();
    }
};

const excluirsabor = async (req, res) => {
    const { id } = req.body;

    try {
        const del = await db.query("DELETE FROM sabor WHERE id = ?", [id]);

        const info = { msg: "" };

        if (del[0].affectedRows === 1) {
            info.msg = "Sabor removido";
        } else {
            info.msg = "Sabor não encontrado";
        }
            
        res.send(info).end();
    } catch (error) {
        res.status(400).send(error).end();
    }

};

module.exports = {
    listarsabores,
    cadastrarsabor,
    atualizarsabor,
    excluirsabor
};
