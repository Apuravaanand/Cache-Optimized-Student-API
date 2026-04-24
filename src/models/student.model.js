import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            index: true
        },

        phone: {
            type: String,
            required: true
        },

        rollNumber: {
            type: String,
            required: true,
            unique: true,
            uppercase: true
        },

        department: {
            type: String,
            required: true,
            enum: ["CSE", "ECE", "ME", "CE", "EE"]
        },

        year: {
            type: Number,
            required: true,
            min: 1,
            max: 4
        },

        semester: {
            type: Number,
            required: true,
            min: 1,
            max: 8
        },

        cgpa: {
            type: Number,
            min: 0,
            max: 10,
            default: 0
        },

        attendance: {
            type: Number,
            min: 0,
            max: 100,
            default: 0
        },

        subjects: [
            {
                name: String,
                marks: Number
            }
        ],

        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

studentSchema.virtual("isPassed").get(function () {
    return this.cgpa >= 5;
});

studentSchema.set("toJSON", { virtuals: true });

const Student = mongoose.model("Student", studentSchema);

export default Student;