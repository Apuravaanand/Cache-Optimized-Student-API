import Student from "../models/student.model.js";

export const createStudent = async (data) => {
    const student = await Student.create(data);
    return student;
};

export const getStudentById = async (id) => {
    console.log("Fetching from DB...");
    const student = await Student.findById(id);
    return student;
};

export const getAllStudents = async () => {
    const students = await Student.find().sort({ createdAt: -1 });
    return students;
};

export const updateStudent = async (id, data) => {
    const student = await Student.findByIdAndUpdate(
        id,
        data,
        {
            new: true,
            runValidators: true
        }
    );

    return student;
};


export const deleteStudent = async (id) => {
    const student = await Student.findByIdAndDelete(id);
    return student;
};