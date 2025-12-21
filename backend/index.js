const app = require('express')();
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

// Middleware
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"],
    },
});

io.on("connection", (socket) => {
    socket.on("send_message", (data) => {
        socket.broadcast.emit("recieve_message", data);
    });
});

server.listen(8000, () => {
    console.log("Server is running");
});

