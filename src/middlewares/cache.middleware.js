import redis from "redis";
import dotenv from "dotenv";

dotenv.config();

// Create Redis client
const redisClient = redis.createClient({
    url: process.env.REDIS_URL || "redis://localhost:6379"
});

redisClient.on("error", (err) => console.error("Redis Error:", err));

redisClient.connect().then(() => console.log("Connected to Redis!"))
    .catch((err) => console.error("Redis connection failed:", err));

// Middleware factory: keyPrefix = 'student' or 'students', ttl in seconds
export const cacheMiddleware = (keyPrefix, ttl = 60) => {
    return async (req, res, next) => {
        const key = `${keyPrefix}:${req.params.id || "all"}`; // dynamic key

        try {
            const cachedData = await redisClient.get(key);

            if (cachedData) {
                console.log(`Cache HIT: ${key}`);
                return res.status(200).json({
                    success: true,
                    cached: true,
                    data: JSON.parse(cachedData)
                });
            }

            console.log(`Cache MISS: ${key}`);

            // Override res.json to cache the response
            const originalJson = res.json.bind(res);
            res.json = async (body) => {
                // Cache only the 'data' property if it exists
                const dataToCache = body.data || body;
                await redisClient.setEx(key, ttl, JSON.stringify(dataToCache));
                console.log(`Cached key: ${key} for ${ttl}s`);
                return originalJson(body);
            };

            next();
        } catch (err) {
            console.error("Redis error:", err);
            next(); // proceed if Redis fails
        }
    };
};