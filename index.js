const http = require("http");
const WebSocketServer = require("websocket").server;

const httpserver = http.createServer((req, res) => {
  console.log("We have received a request!");
});

const websocket = new WebSocketServer({
  httpServer: httpserver,
});

websocket.on("request", (request) => {
  const connection = request.accept(null, request.origin);
  global.connection = connection
  console.log("WebSocket connection accepted.");

  connection.on("open", () => console.log("Open!!"));
  connection.on("close", () => {
    console.log("Closed!!!");
  });
  connection.on("message", (message) => {
    if (message.type === "utf8") {
      console.log(`Received Message: ${message.utf8Data}`);
    }
  });
});

httpserver.listen(8080, () => {
  console.log("My server is listening to port 8080");
});
