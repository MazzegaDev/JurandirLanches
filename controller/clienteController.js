const PedidosModel = require("../model/pedidosModel");
const InsumosModel = require("../model/InsumosModel");
class ClienteController {
  //Todas as possibilidades do cliente

  admView(req, res){
    res.render("adm")
  }

  async listaPedidosView(req, res) {
    //Renderizar os pedidos feitos.
    let pedModel = new PedidosModel();
    let lista = await pedModel.listarPedidos();

    res.render("listaPedidos", { lista: lista });
  }

  async pedidoView(req, res){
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

  async fazerPedido(req, res) {
    let nomeCli = req.body.nomeCli;
    let endeCli = req.body.endeCli;
    let selPao = req.body.selPao;
    let selQueijo = req.body.selQueijo;
    let selHam = req.body.selHam;
    let selAcom = req.body.selAcom;
    if(nomeCli && endeCli && selPao && selQueijo && selHam && selAcom){
        let novoPedido = new PedidosModel();
        novoPedido.nome = nomeCli;
        novoPedido.endereco = endeCli;
        novoPedido.pao_id = selPao;
        novoPedido.que_id = selQueijo;
        novoPedido.ham_id = selHam;
        novoPedido.aco_id = selAcom;
        if(await novoPedido.cadastrarPedido()){
            res.send({ok: true, msg: "Seu pedido foi enviado!"});
        }else{
            res.send({ok: false, msg: "Nao foi possivel lançar seu pedido."})
        }
    }else{
        res.send({ok: false, msg: "O pedido possui dados invalidos."});
    }

  }

  homeView(req, res) {
    res.render("home");
  }
}
module.exports = ClienteController;
