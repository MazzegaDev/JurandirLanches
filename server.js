const express = require("express");
const server = express();
const port = 3000;

const cliRouter = require("./route/clienteRouter");
const lanchRouter = require("./route/lanchoneteRouter");
const expressEjsLayouts = require("express-ejs-layouts");
const homeRouter = require("./route/homeRouter");

server.set("view engine", "ejs");
server.use(express.static('public'))

// server.set("layout", "./adm.ejs")
// server.use(expressEjsLayouts)

server.use(express.json());
server.use(express.urlencoded({extended: true}));

server.use("/", homeRouter);

server.use("/cliente", cliRouter);

server.use("/lanchonete", lanchRouter);


server.listen(port, () => {
    console.log(`http://localhost:${port}`);
})