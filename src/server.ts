import express from "express";
import router from "./routes";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./docs/swagger";
const server=express();


server.use("/payments/webhook", express.raw({ type: "application/json" }));
server.use(express.json())
server.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
server.use(router)



export default server;