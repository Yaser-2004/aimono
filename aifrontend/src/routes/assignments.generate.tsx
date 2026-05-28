import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Check, Loader2, Sparkles } from "lucide-react";
import { AppShell } from "@/components/app/AppShell";
import { ProgressBar } from "@/components/app/ProgressBar";
import { useAssignmentStore, GenStep, Paper } from "@/store/assignment-store";

export const Route = createFileRoute("/assignments/generate")({
  head: () => ({ meta: [{ title: "Generating — VedaAI" }] }),
  component: GeneratePage,
});

const STEPS: { key: GenStep; label: string }[] = [
  { key: "structuring", label: "Structuring Prompt" },
  { key: "generating", label: "Generating Questions" },
  { key: "sectioning", label: "Creating Sections" },
  { key: "finalizing", label: "Finalizing Paper" },
];

function buildMockPaper(): Paper {
  return {
    school: "Delhi Public School, Sector-4, Bokaro",
    subject: "Science",
    className: "8th",
    timeAllowed: "45 minutes",
    maxMarks: 20,
    sections: [
      {
        title: "Section A",
        instructions: "Short Answer Questions — Attempt all questions. Each question carries 2 marks.",
        questions: [
          { text: "Define electroplating. Explain its purpose.", difficulty: "Easy", marks: 2 },
          { text: "What is the role of a conductor in the process of electrolysis?", difficulty: "Medium", marks: 2 },
          { text: "Why does a solution of copper sulfate conduct electricity?", difficulty: "Easy", marks: 2 },
          { text: "Describe one example of the chemical effect of electric current in daily life.", difficulty: "Medium", marks: 2 },
          { text: "Explain why electric current is said to have chemical effects.", difficulty: "Medium", marks: 2 },
        ],
      },
      {
        title: "Section B",
        instructions: "Long Answer Questions — Each question carries 5 marks.",
        questions: [
          { text: "How is sodium hydroxide prepared during the electrolysis of brine? Write the chemical reaction involved.", difficulty: "Hard", marks: 5 },
          { text: "What happens at the cathode and anode during the electrolysis of water? Name the gases evolved.", difficulty: "Hard", marks: 5 },
        ],
      },
    ],
    answerKey: [
      "Electroplating is the process of depositing a thin layer of metal on the surface of another metal using electric current.",
      "A conductor allows the flow of electric current, causing ions in the electrolyte to move and enabling chemical changes at electrodes.",
      "Copper sulfate solution contains free copper and sulfate ions which carry electric charge, thus conducting electricity.",
    ],
  };
}

function GeneratePage() {
  const nav = useNavigate();
  const { step, progress, setStep, setProgress, setPaper, form, addAssignment } =
    useAssignmentStore();

  useEffect(() => {
    let p = 0;
    setStep("structuring");
    setProgress(0);
    const seq: GenStep[] = ["structuring", "generating", "sectioning", "finalizing"];
    const id = setInterval(() => {
      p = Math.min(100, p + 2 + Math.random() * 4);
      setProgress(p);
      const idx = Math.min(seq.length - 1, Math.floor((p / 100) * seq.length));
      setStep(seq[idx]);
      if (p >= 100) {
        clearInterval(id);
        setStep("done");
        setPaper(buildMockPaper());
        addAssignment({
          title: form.title || "Untitled Assignment",
          due: form.dueDate || "-",
        });
        setTimeout(() => nav({ to: "/assignments/paper" }), 600);
      }
    }, 180);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AppShell title="Create New">
      <div className="max-w-2xl mx-auto pt-6 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl bg-ink text-ink-foreground p-8 shadow-2xl"
        >
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-full bg-primary/20 grid place-items-center">
              <Sparkles className="size-5 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">Generating Question Paper…</h2>
              <p className="text-sm opacity-70">VedaAI is crafting your assessment</p>
            </div>
          </div>

          <div className="mt-6">
            <ProgressBar value={progress} />
            <div className="mt-2 text-right text-xs opacity-70 tabular-nums">
              {Math.floor(progress)}%
            </div>
          </div>

          <ol className="mt-6 space-y-3">
            {STEPS.map((s) => {
              const idx = STEPS.findIndex((x) => x.key === step);
              const curIdx = STEPS.findIndex((x) => x.key === s.key);
              const done = step === "done" || curIdx < idx;
              const active = curIdx === idx && step !== "done";
              return (
                <li key={s.key} className="flex items-center gap-3 text-sm">
                  <span
                    className={`size-6 grid place-items-center rounded-full ${
                      done
                        ? "bg-success text-ink"
                        : active
                          ? "bg-primary/20 text-primary"
                          : "bg-white/5 text-white/40"
                    }`}
                  >
                    {done ? (
                      <Check className="size-3.5" />
                    ) : active ? (
                      <Loader2 className="size-3.5 animate-spin" />
                    ) : (
                      <span className="size-1.5 rounded-full bg-current" />
                    )}
                  </span>
                  <span className={done || active ? "" : "opacity-50"}>{s.label}</span>
                </li>
              );
            })}
          </ol>
        </motion.div>
      </div>
    </AppShell>
  );
}