const WebSocket = require("websocket").client;

const client = new WebSocket();

client.on("connect", (connection) => {
  console.log("WebSocket Client Connected");

  connection.on("error", (error) => {
    console.log("Connection Error: " + error.toString());
  });

  connection.on("close", () => {
    console.log("Connection Closed");
  });

  connection.on("message", (message) => {
    if (message.type === "utf8") {
      console.log("Received from Server: ", message.utf8Data);
    }
  });

  // Send a message to the server
  function sendToServer() {
    if (connection.connected) {
      const message = `Hello Server at ${new Date().toISOString()}`;
      console.log("Sent to Server: ", message);
    }
  }

  sendToServer()
});

client.on("connectFailed", (error) => {
  console.log("Connect Error: " + error.toString());
});

// Connect to the server
client.connect("ws://localhost:8080/");
