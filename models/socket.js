module.exports = class Socket {
  constructor(io) {
    this.io = io;
    this.manejarEventos();
  }

  manejarEventos() {
    // Eventos de Socket.IO
    this.io.on("connection", (socket) => {
      console.log("Cliente conectado!");

      socket.on("chat-message", (data) => {
        this.io.emit("mensaje-servidor", data);
        console.log(data);
      });

      socket.on("disconnect", () => {
        console.log("Cliente desconectado");
      });
    });
  }
};
