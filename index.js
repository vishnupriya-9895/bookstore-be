require("dotenv").config();
// this configure the env.file to the application the data insid the env.file will be accessible thorughtout the application via process global object
require("./dbConfig");

const express = require("express"); //importing express 1
const router = require("./routes");
// import cors-1
const cors = require("cors");
//server creation 2
const server = new express();
// use cors-2 (sharing resouce)
server.use(cors());
//middleware to parse json , provided by express 5
server.use(express.json());
server.use('/uploads',express.static('./uploads'))
server.use(router);

//port creation 3
const port = 3000;
// 4
server.listen(port, () => {
  console.log("server is running in", port);
});
