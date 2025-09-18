const express = require("express");
const LanchoneteController = require("../controller/lanchoneteController");
const lanchoneteRouter = express.Router();
const InsumosController = require("../controller/insumosController")

const insumoCtrl = new InsumosController()
const ctrl = new LanchoneteController();

lanchoneteRouter.get("/cadastrarIng", ctrl.cadastrarIngView);
lanchoneteRouter.get("/gerenciarPedidos", ctrl.gerenciarPedidosView);
lanchoneteRouter.get("/adm", ctrl.renderADM);
lanchoneteRouter.post("/deletarPedido", ctrl.deletarPedido);



module.exports = lanchoneteRouter;
