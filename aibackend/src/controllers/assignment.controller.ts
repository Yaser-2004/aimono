import { Request, Response } from "express";
import Assignment from "../models/Assignment";
import { assignmentQueue } from "../queues/assignment.queue";

export const createAssignment = async (
    req: Request,
    res: Response
) => {
    try {
        const assignment = await Assignment.create({
            ...req.body,
            status: "pending",
        });

        await assignmentQueue.add("generate-paper", {
            assignmentId: assignment._id,
            formData: req.body,
        });

        res.json({
            success: true,
            assignmentId: assignment._id,
        });
    } catch (error) {
        res.status(500).json({
            error,
        });
    }
};