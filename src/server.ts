import express from "express";
import router from "./routes";
const server=express();


server.use("/payments/webhook", express.raw({ type: "application/json" }));
server.use(express.json())
server.use(router)



export default server;