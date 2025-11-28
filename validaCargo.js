const validaGerente = (req, res, next) => {
    const cargo = req.headers['user'].cargo;

    if(cargo === "GERENTE") {
        next();
    }else {
        res.status(401).send("Sem nivel de acesso").end();
    }
};

const validaPizzaiolo = (req, res, next) => {
    const cargo = req.headers['user'].cargo;

    if(cargo === "PIZZAIOLO") {
        next();
    }else {
        res.status(401).send("Sem nivel de acesso").end();
    }
};

const validaEntregador = (req, res, next) => {
    const cargo = req.headers['user'].cargo;

    if(cargo === "ENTREGADOR") {
        next();
    }else {
        res.status(401).send("Sem nivel de acesso").end();
    }
};

module.exports = {
    validaGerente,
    validaPizzaiolo,
    validaEntregador
}