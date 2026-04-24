// src/config/redis.js
import redis from "redis";
import dotenv from "dotenv";

dotenv.config();

const redisClient = redis.createClient({
    url: process.env.REDIS_URL
});

redisClient.on("error", (err) => console.error("Redis Error:", err));

redisClient.connect().then(() => {
    // console.log("Connected to Redis!");
}).catch((err) => console.error("Redis connection failed:", err));

export default redisClient;