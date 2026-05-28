import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VedaAI — AI Assessment Creator" },
      { name: "description", content: "Create AI-powered assignments and rubrics for your classes." },
    ],
  }),
  component: () => <Navigate to="/assignments" />,
});
