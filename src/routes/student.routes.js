import express from "express";
import {
    createStudent,
    getStudent,
    getAllStudents,
    updateStudent,
    deleteStudent
} from "../controllers/student.controller.js";
import { cacheMiddleware } from "../middlewares/cache.middleware.js";

const router = express.Router();

// Routes
router.post("/student", createStudent);
router.get("/students", cacheMiddleware("students", 60), getAllStudents);
router.get("/student/:id", cacheMiddleware("student", 60), getStudent);
router.put("/student/:id", updateStudent);
router.delete("/student/:id", deleteStudent);

export default router;