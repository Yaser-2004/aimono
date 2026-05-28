import mongoose from "mongoose";

const AssignmentSchema = new mongoose.Schema(
    {
        title: String,
        subject: String,
        className: String,
        dueDate: String,

        status: {
            type: String,
            enum: ["pending", "processing", "completed", "failed"],
            default: "pending",
        },

        paper: Object,
    },
    { timestamps: true }
);

export default mongoose.model("Assignment", AssignmentSchema);