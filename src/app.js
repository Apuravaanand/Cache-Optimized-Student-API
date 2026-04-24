import express from "express";
import studentRoutes from "./routes/student.routes.js";

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api/v1", studentRoutes);

export default app;