const http = require("http");
const express = require("express");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const PORT = 8000;
const path = require("path");

const io = new Server(server);

app.use(express.static(path.resolve("./public")));

app.get("/",(req,res)=>{
    return res.sendFile("/public/index");
})

io.on('connection', (socket) => {
  console.log('a user connected',socket.id);
  socket.on('chat message', (msg) => {
    console.log('message: ' + msg);
    io.emit('chat message', msg);
  });
  socket.on('disconnect', () => {
    console.log('user disconnected',socket.id);
  });
});

server.listen(PORT,(error)=>{
    if(error) {
        console.log(`can't listen to ${PORT}`, error);
        return;
    }
    console.log(`server is listening to ${PORT} port!`);
})