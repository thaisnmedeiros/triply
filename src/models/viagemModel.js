/* conecta com o banco de dados */
var database = require("../database/config");

function cadastrar(titulo, imagemCapa, descricao, destino, pais, dataInicio, dataFim, orcamento, status, fkUsuario) {

    var instrucaoSql = `
        INSERT INTO viagem
        (titulo, imagemCapa, descricao, destino, pais, dataInicio, dataFim, orcamento, status, fkUsuario)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
    `;

    var valores = [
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
    ];

    return database.executar(instrucaoSql, valores);
}

function listarPorUsuario(fkUsuario) {
    /*listarPorUsuario*/

    var instrucaoSql = `
        SELECT * FROM viagem
        WHERE fkUsuario = ?;
    `;

    return database.executar(instrucaoSql, [fkUsuario]);
}

// Atualiza as informações de uma viagem cadastrada
function editarViagem(titulo, descricao, destino, pais, dataInicio, dataFim, orcamento, status, idViagem, fkUsuario) {

    var instrucaoSql = `
        UPDATE viagem
        SET titulo = ?,
            descricao = ?,
            destino = ?,
            pais = ?,
            dataInicio = ?,
            dataFim = ?,
            orcamento = ?,
            status = ?
        WHERE idViagem = ? AND fkUsuario = ?;
    `;

    var valores = [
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
    ];

    return database.executar(instrucaoSql, valores);
}

module.exports = {
    cadastrar,
    listarPorUsuario,
    editarViagem
};