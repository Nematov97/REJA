console.log("Web Serverni yozamiz");

const express = require("express");
const app = express();
const http = require("http");
// 1 Kirish code
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2 Session code

// 3 Views code
app.set("views", "views");
app.set("view engine", "ejs");

// 4 Routing code
app.get("/hello", function (req, res) {
  res.end("<h1>HELLO WORL By NEO</h1>");
});

app.get("/gift", function (req, res) {
  res.end("<h1>Your present is here</h1>");
});

app.get("/main", function (req, res) {
  res.end("<h1>You are in main page</h1>");
});
const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function () {
  console.log(`The server is running seccessfully on port: ${PORT}`);
});
