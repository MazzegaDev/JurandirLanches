const PedidosModel = require("../model/pedidosModel");

class LanchoneteController {
  //Todas as possibilidades da lanchonete
  cadastrarIngView(req, res) {
    //Renderiza a pagina de cadastro de ingredientes

    res.render("lanchonete/cadastrarIng");
  }

  renderADM(req, res) {
    res.render("lanchonete/adm");
  }

  async gerenciarPedidosView(req, res) {
    //Renderiza a pagina que mostra os pedidos do cliente
    //Importa a model de pedidos.
    //No front ent habiliar a Ui de deletar e cadastrar
    let pedModel = new PedidosModel();
    let lista = await pedModel.listarPedidos();
    res.render("lanchonete/gerenciarPedidos", { lista: lista });
  }

  async deletarPedido(req, res) {
    let idPedido = req.body.idPedido;
    if (idPedido) {
      let pedModel = new PedidosModel();
      if (await pedModel.deletarPedido(idPedido)) {
        res.send({ ok: true, msg: "Pedido deletado" });
      } else {
        res.send({ ok: true });
      }
    } else {
      res.send({ ok: false, msg: "ID invalido." });
    }
  }
}

module.exports = LanchoneteController;
