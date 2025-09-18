const InsumosModel = require("../model/InsumosModel");

class InsumosController {
  async listarInsuno(req, res) {
    let insuModel = new InsumosModel();
    let pao = await insuModel.listarPao();
    let queijo = await insuModel.listarQueijo();
    let hamburguer = await insuModel.listarHamburguer();
    let acompanhamento = await insuModel.listarAcompanhamento();

    //Renderiza os inusmos cadastrados na hora de fazer o pedido
    res.render("pedido", {
      pao: pao,
      queijo: queijo,
      hamburguer: hamburguer,
      acompanhamento: acompanhamento,
    });
  }

  
  
}

module.exports = InsumosController;
