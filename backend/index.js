// const express = require('express');
// const dotenv = require('dotenv');


// import express from "express";
// import dotenv from "dotenv";
// import connectDB from "./config/database.js";
// import userRoute from  "./routes/userRoutes.js"
// import cookieParser from "cookie-parser";
// import messageRoute from "./routes/messageRoute.js";
// import cors from "cors"

// dotenv.config();

// const app = express();
// const PORT = process.env.PORT || 8080;

// app.use(express.urlencoded({extended:true}))
// app.use(express.json());
// app.use(cookieParser());
// const corsOption={
//     origin:'http://localhost:5173',
//     credentials:true
// };
// app.use(cors(corsOption))

// app.use("/api/v1/user",userRoute);
// app.use("/api/v1/message",messageRoute);

// app.listen(PORT, () => {
//     connectDB();
//     console.log(`Server listening at port ${PORT}`);
// });





// import express from "express";
// import dotenv from "dotenv";
// import connectDB from "./config/database.js";
// import userRoute from "./routes/userRoutes.js";
// import messageRoute from "./routes/messageRoute.js";
// import cookieParser from "cookie-parser";
// import cors from "cors";
// import http from "http";
// import { Server } from "socket.io";

// dotenv.config();

// const app = express();
// const PORT = process.env.PORT || 8080;

// // middleware
// app.use(express.urlencoded({ extended: true }));
// app.use(express.json());
// app.use(cookieParser());

// const corsOption = {
//   origin: "http://localhost:5173",
//   credentials: true,
// };
// app.use(cors(corsOption));

// // routes
// app.use("/api/v1/user", userRoute);
// app.use("/api/v1/message", messageRoute);

// // 🔥 IMPORTANT: create server
// const server = http.createServer(app);


// const io = new Server(server, {
//   cors: {
//     origin: "http://localhost:5173",
//     methods: ["GET", "POST"],
//   },
// });

// export const getReceiverSocketId=(receiverId)=>{
//   return userSocketMap[receiverId];
// }

// const userSocketMap = {};

// io.on("connection", (socket) => {
//   console.log("User connected:", socket.id);

//   const userId = socket.handshake.query.userId;

//   // ❌ pehle emit mat karo
//   if (userId) {
//     userSocketMap[userId] = socket.id;

//     // ✅ yaha emit karo
//     io.emit("getOnlineUsers", Object.keys(userSocketMap));
//   }

//   socket.on("disconnect", () => {
//     console.log("User disconnected:", socket.id);

//     if (userId) {
//       delete userSocketMap[userId];

//       // ✅ yaha bhi emit
//       io.emit("getOnlineUsers", Object.keys(userSocketMap));
//     }
//   });
// });

// // ❌ app.listen hata diya
// // ✅ server.listen use karo
// server.listen(PORT, () => {
//   connectDB();
//   console.log(`Server running on port ${PORT}`);
// });







import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/database.js";
import userRoute from "./routes/userRoutes.js";
import messageRoute from "./routes/messageRoute.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";
import { User } from "./models/userModel.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

const corsOption = {
  origin: "http://localhost:5173",
  credentials: true,
};
app.use(cors(corsOption));

// routes
app.use("/api/v1/user", userRoute);
app.use("/api/v1/message", messageRoute);

// create server
const server = http.createServer(app);

// ✅ SOCKET SETUP
let io;  // important
const userSocketMap = {};

// ✅ export functions
export const getIO = () => {
  if (!io) {
    throw new Error("Socket.io not initialized");
  }
  return io;
};

export const getReceiverSocketIds = (receiverId) => {
  return userSocketMap[receiverId] || [];
};

// ✅ initialize io
io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

// socket connection
io.on("connection", async (socket) => {
  console.log("User connected:", socket.id);

  const userId = socket.handshake.query.userId;

  if (userId) {
    if (!userSocketMap[userId]) {
      userSocketMap[userId] = [];
      try {
        await User.findByIdAndUpdate(userId, { isOnline: true });
      } catch (err) {
        console.log("DB Online Update Error:", err);
      }
    }
    userSocketMap[userId].push(socket.id);

    io.emit("getOnlineUsers", Object.keys(userSocketMap));
  }

  socket.on("disconnect", async () => {
    console.log("User disconnected:", socket.id);

    if (userId && userSocketMap[userId]) {
      userSocketMap[userId] = userSocketMap[userId].filter(id => id !== socket.id);

      if (userSocketMap[userId].length === 0) {
        delete userSocketMap[userId];
        try {
          await User.findByIdAndUpdate(userId, { isOnline: false });
        } catch (err) {
          console.log("DB Offline Update Error:", err);
        }
      }

      io.emit("getOnlineUsers", Object.keys(userSocketMap));
    }
  });
});

// start server
server.listen(PORT, () => {
  connectDB();
  console.log(`Server running on port ${PORT}`);
});