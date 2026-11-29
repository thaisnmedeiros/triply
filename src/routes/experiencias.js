var express = require("express");
var router = express.Router();

var experienciaController = require("../controllers/experienciaController");

// Cadastra uma atividade no roteiro da viagem
router.post("/cadastrar", function (req, res) {
    experienciaController.cadastrarAtividade(req, res);
});

// Lista as atividades cadastradas de uma viagem
router.get("/listar/:fkViagem", function (req, res) {
    experienciaController.listarAtividades(req, res);
});

// Exclui uma atividade do roteiro da viagem
router.delete("/excluir/:idExperiencia/:fkViagem", function (req, res) {
    experienciaController.excluirAtividade(req, res);
});

module.exports = router;