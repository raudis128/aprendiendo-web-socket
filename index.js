const Server = require("./models/server");
const Socket = require("./models/socket");
const server = new Server();

const io = require("socket.io")(server.server, {
  cors: {
    origin: "*",
  },
});
const socket = new Socket(io);
// Ejecutar servidor
server.ejecutar();
