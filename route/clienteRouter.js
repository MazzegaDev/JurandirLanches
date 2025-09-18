const express = require("express");
const clienteRouter = express.Router();
const ClienteController = require("../controller/clienteController");

const ctrl = new ClienteController();

clienteRouter.get("/", ctrl.homeView);
clienteRouter.get("/pedido", ctrl.pedidoView);
clienteRouter.get("/listaPedidos", ctrl.listaPedidosView);
clienteRouter.post("/fazerPedido", ctrl.fazerPedido);

module.exports = clienteRouter;
