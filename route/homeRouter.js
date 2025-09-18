const express = require("express");
const HomeController = require("../controller/homeController");

const homeRouter = express.Router();
const ctrl = new HomeController();

homeRouter.get("/", ctrl.renderHome);

module.exports = homeRouter;