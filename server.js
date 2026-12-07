const http = require("http");

const mongodb = require("mongodb");
let db;
const connectionString =
  "mongodb+srv://samcheok8464_db_user:lNfcJl96oR0k1sEg@neo.bzidz4a.mongodb.net/";

mongodb.connect(
  connectionString,
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  },
  (err, client) => {
    if (err) console.log("ERROR on connection MongoDB");
    else {
      console.log("MongoDB connection succeed");
      module.exports = client;

      const app = require("./app");
      const server = http.createServer(app);
      let PORT = 3000;
      server.listen(PORT, function () {
        console.log(
          `The server is running seccessfully on port: ${PORT}, http://localhost:${PORT}`,
        );
      });
    }
  },
);
