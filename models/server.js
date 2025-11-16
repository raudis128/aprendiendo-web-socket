const express = require("express");
const http = require("http");
const path = require("path");
require("dotenv").config();

class Server {
  constructor() {
    this.app = express();
    this.port = process.env.PORT;

    // Crear servidor http a partir de express
    this.server = http.createServer(this.app);

    // Inicializar middlewares
    this.middleware();
  }

  middleware() {
    this.app.use(express.static(path.resolve(__dirname, "../public")));
  }

  ejecutar() {
    this.server.listen(this.port, () => {
      console.log("Servidor iniciado en el puerto " + this.port);
    });
  }
}

module.exports = Server;
