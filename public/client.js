const socket = io();
const statusElement = document.getElementById("status");
const pingButton = document.getElementById("pingButton");

socket.on("connect", () => {
  statusElement.textContent = `Connected: ${socket.id}`;
});
socket.on("disconnect", (reason) => {
  statusElement.textContent = `Disconnected: ${reason}`;
});

pingButton.addEventListener("click", () => {
  socket.emit("ping-server", {
    message: `Hello from client(browser) with id: ${socket.id}`,
    sentAt: new Date().toISOString(),
  });
});

socket.on("pong-server", (data) => {
  alert(data.message);
});
