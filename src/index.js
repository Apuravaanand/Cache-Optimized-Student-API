import express from "express";
import dotenv from "dotenv";
dotenv.config();
import compression from "compression";
app.use(compression());
import connectDB from "./config/db.js";
import "./config/redis.js";

import app from "./app.js";

const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});