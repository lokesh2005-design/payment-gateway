import express from "express";
import healthRouter from "./routes/health.routes.js";
import protectedRouter from "./routes/protected.routes.js";

const app = express();

app.use(express.json());

app.use("/health", healthRouter);
app.use("/api/v1/protected", protectedRouter);

export default app;
