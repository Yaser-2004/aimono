import { Worker } from "bullmq";
import { redisConnection } from "../config/redis";
import Assignment from "../models/Assignment";
import { generatePaper } from "../services/gemini.service";
import { buildPrompt } from "../services/prompt.service";

new Worker(
    "assignment-generation",
    async (job) => {
        const { assignmentId, formData } = job.data;

        await Assignment.findByIdAndUpdate(assignmentId, {
            status: "processing",
        });

        const prompt = buildPrompt(formData);

        const response = await generatePaper(prompt);

        let parsed;

        try {
            parsed = JSON.parse(response);
        } catch {
            throw new Error("Invalid AI JSON");
        }

        await Assignment.findByIdAndUpdate(assignmentId, {
            status: "completed",
            paper: parsed,
        });

        console.log("Assignment generated");
    },
    {
        connection: redisConnection,
    }
);