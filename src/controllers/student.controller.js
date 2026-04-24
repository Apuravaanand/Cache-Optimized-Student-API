import * as studentService from "../services/student.service.js";
import redisClient from "../config/redis.js";

// Create Student
export const createStudent = async (req, res) => {
    try {
        const student = await studentService.createStudent(req.body);

        // Invalidate students list cache
        await redisClient.del("students:all");

        res.status(201).json({
            success: true,
            data: student
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get Single Student
export const getStudent = async (req, res) => {
    try {
        const student = await studentService.getStudentById(req.params.id);

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        // Save in Redis cache
        const key = res.locals.cacheKey || `student:${req.params.id}`;
        const ttl = res.locals.cacheTTL || 60; // default 60 seconds
        await redisClient.set(key, JSON.stringify(student), { EX: ttl });

        res.json({
            success: true,
            data: student
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update Student
export const updateStudent = async (req, res) => {
    try {
        const student = await studentService.updateStudent(req.params.id, req.body);

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        // Invalidate cache
        await redisClient.del(`student:${req.params.id}`);
        await redisClient.del("students:all");

        res.json({
            success: true,
            data: student
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete Student
export const deleteStudent = async (req, res) => {
    try {
        const student = await studentService.deleteStudent(req.params.id);

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        // Invalidate cache
        await redisClient.del(`student:${req.params.id}`);
        await redisClient.del("students:all");

        res.json({
            success: true,
            message: "Student deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get All Students
export const getAllStudents = async (req, res) => {
    try {
        const students = await studentService.getAllStudents();

        // Save in Redis cache
        const key = res.locals.cacheKey || "students:all";
        const ttl = res.locals.cacheTTL || 60; // default 60 seconds
        await redisClient.set(key, JSON.stringify(students), { EX: ttl });

        res.json({
            success: true,
            results: students.length,
            data: students
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};