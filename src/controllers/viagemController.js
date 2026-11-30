/* é responsável por receber os dados da viagem, verificar se as informações necessárias foram enviadas e encaminhá-las ao Model para salvar no banco de dados */


var viagemModel = require("../models/viagemModel");

function cadastrar(req, res) {

    let titulo = req.body.tituloServer;
    let imagemCapa = req.body.imagemCapaServer;
    let descricao = req.body.descricaoServer;
    let destino = req.body.destinoServer;
    let pais = req.body.paisServer;
    let dataInicio = req.body.dataInicioServer;
    let dataFim = req.body.dataFimServer;
    let orcamento = req.body.orcamentoServer;
    let status = req.body.statusServer;
    let fkUsuario = req.body.fkUsuarioServer;

    if (titulo == undefined) {
        res.status(400).send("O nome da viagem não foi informado!");
    } else if (destino == undefined) {
        res.status(400).send("O destino não foi informado!");
    } else if (dataInicio == undefined) {
        res.status(400).send("A data de início não foi informada!");
    } else if (dataFim == undefined) {
        res.status(400).send("A data de término não foi informada!");
    } else if (orcamento == undefined) {
        res.status(400).send("O orçamento não foi informado!");
    } else if (status == undefined) {
        res.status(400).send("O status não foi informado!");
    } else if (imagemCapa == undefined || imagemCapa == "") {
        res.status(400).send("A imagem da viagem não foi selecionada!");
    } else if (fkUsuario == undefined) {
        res.status(400).send("O usuário não foi identificado!");
    } else {

        viagemModel.cadastrar(
            titulo,
            imagemCapa,
            descricao,
            destino,
            pais,
            dataInicio,
            dataFim,
            orcamento,
            status,
            fkUsuario
        )
            .then(function (resultado) {
                res.json(resultado);
            })
            .catch(function (erro) {
                console.log(erro);
                res.status(500).json(erro.sqlMessage);
            });
    }
}

function listarPorUsuario(req, res) {
    /*retorna as viagens por usuario */

    let fkUsuario = req.params.fkUsuario;

    if (fkUsuario == undefined) {
        res.status(400).send("O usuário não foi identificado!");
    } else {

        viagemModel.listarPorUsuario(fkUsuario)
            .then(function (resultado) {
                res.json(resultado);
            })
            .catch(function (erro) {
                console.log(erro);
                res.status(500).json(erro.sqlMessage);
            });
    }
}

// Recebe e valida os dados da edição de uma viagem
function editarViagem(req, res) {

    // Recupera os IDs enviados pela rota
    let idViagem = req.params.idViagem;
    let fkUsuario = req.params.fkUsuario;

    // Recupera os dados enviados pelo formulário
    let titulo = req.body.tituloServer;
    let descricao = req.body.descricaoServer;
    let destino = req.body.destinoServer;
    let pais = req.body.paisServer;
    let dataInicio = req.body.dataInicioServer;
    let dataFim = req.body.dataFimServer;
    let orcamento = req.body.orcamentoServer;
    let status = req.body.statusServer;

    // Valida os campos obrigatórios
    if (titulo == undefined || titulo == "") {
        res.status(400).send("Informe o título da viagem!");
    } else if (descricao == undefined || descricao == "") {
        res.status(400).send("Informe a descrição da viagem!");
    } else if (destino == undefined || destino == "") {
        res.status(400).send("Informe o destino!");
    } else if (pais == undefined || pais == "") {
        res.status(400).send("Informe o país!");
    } else if (dataInicio == undefined || dataInicio == "") {
        res.status(400).send("Informe a data de ida!");
    } else if (dataFim == undefined || dataFim == "") {
        res.status(400).send("Informe a data de retorno!");
    } else if (dataFim < dataInicio) {
        res.status(400).send("A data de retorno não pode ser anterior à data de ida!");
    } else if (orcamento == undefined || orcamento === "" ||
        !Number.isFinite(Number(orcamento)) || Number(orcamento) < 0) {
        res.status(400).send("Informe um orçamento válido!");
    } else if (status != "Planejamento" &&
        status != "Confirmada" &&
        status != "Em andamento" &&
        status != "Concluída" &&
        status != "Cancelada") {

        res.status(400).send("Status inválido!");

    } else {
        // Envia os dados validados para o Model
        viagemModel.editarViagem(
            titulo,
            descricao,
            destino,
            pais,
            dataInicio,
            dataFim,
            orcamento,
            status,
            idViagem,
            fkUsuario
        )
            .then(function (resultado) {
                if (resultado.affectedRows > 0) {
                    res.json(resultado);
                } else {
                    res.status(404).send("Viagem não encontrada!");
                }
            })
            .catch(function (erro) {

                console.log("Erro ao editar viagem:", erro);
                res.status(500).send("Erro ao editar viagem!");

            });
    }
}

module.exports = {
    cadastrar,
    listarPorUsuario,
    editarViagem
};