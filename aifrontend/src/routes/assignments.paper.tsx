import { createFileRoute, useNavigate, Navigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Download, RefreshCw, Share2, Printer } from "lucide-react";
import { AppShell } from "@/components/app/AppShell";
import { DifficultyBadge, MarksBadge } from "@/components/app/Badge";
import { useAssignmentStore } from "@/store/assignment-store";

export const Route = createFileRoute("/assignments/paper")({
  head: () => ({ meta: [{ title: "Question Paper — VedaAI" }] }),
  component: PaperPage,
});

function PaperPage() {
  const nav = useNavigate();
  const paper = useAssignmentStore((s) => s.paper);
  if (!paper) return <Navigate to="/assignments/new" />;

  return (
    <AppShell title="Create New">
      <div className="max-w-3xl mx-auto pb-32">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-ink text-ink-foreground p-5"
        >
          <p className="text-sm leading-relaxed">
            Certainly! Here is a customized Question Paper for your {paper.subject} class — {paper.className}.
          </p>
          <button className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/15 px-3 py-1.5 text-xs font-medium">
            <Download className="size-3.5" /> Download as PDF
          </button>
        </motion.div>

        <motion.article
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-4 rounded-2xl bg-card border border-border/60 p-8 print:shadow-none print:border-0"
        >
          <header className="text-center">
            <h1 className="text-2xl font-bold">{paper.school}</h1>
            <p className="mt-1 text-sm">Subject: {paper.subject}</p>
            <p className="text-sm">Class: {paper.className}</p>
          </header>

          <div className="mt-6 flex items-center justify-between text-sm">
            <span><b>Time Allowed:</b> {paper.timeAllowed}</span>
            <span><b>Maximum Marks:</b> {paper.maxMarks}</span>
          </div>
          <p className="mt-3 text-sm">All questions are compulsory unless stated otherwise.</p>

          <div className="mt-6 space-y-2 text-sm">
            <div>Name: <span className="inline-block w-48 border-b border-foreground/40" /></div>
            <div>Roll Number: <span className="inline-block w-40 border-b border-foreground/40" /></div>
            <div>Class: {paper.className} Section: <span className="inline-block w-24 border-b border-foreground/40" /></div>
          </div>

          {paper.sections.map((sec, si) => (
            <section key={si} className="mt-8">
              <h2 className="text-center text-lg font-semibold">{sec.title}</h2>
              <p className="mt-2 text-sm italic text-muted-foreground">{sec.instructions}</p>
              <ol className="mt-4 space-y-3">
                {sec.questions.map((q, qi) => (
                  <motion.li
                    key={qi}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.02 * qi }}
                    className="flex gap-3 items-start rounded-xl p-2 hover:bg-muted/40"
                  >
                    <span className="text-sm font-semibold tabular-nums w-6">{qi + 1}.</span>
                    <div className="flex-1">
                      <p className="text-sm">{q.text}</p>
                      <div className="mt-1.5 flex items-center gap-1.5">
                        <DifficultyBadge level={q.difficulty} />
                        <MarksBadge marks={q.marks} />
                      </div>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </section>
          ))}

          <div className="mt-8 pt-4 border-t border-border">
            <h3 className="text-base font-semibold">Answer Key</h3>
            <ol className="mt-2 space-y-2 text-sm list-decimal pl-5 text-muted-foreground">
              {paper.answerKey.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ol>
          </div>
        </motion.article>

        {/* Sticky action bar */}
        <div className="fixed bottom-28 lg:bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 rounded-full bg-ink text-ink-foreground px-2 py-2 shadow-xl">
          <button
            onClick={() => nav({ to: "/assignments/generate" })}
            className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-medium hover:bg-white/10"
          >
            <RefreshCw className="size-3.5" /> Regenerate
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-medium hover:bg-white/10"
          >
            <Printer className="size-3.5" /> Print
          </button>
          <button className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-medium hover:bg-white/10">
            <Share2 className="size-3.5" /> Share
          </button>
          <button className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-2 text-xs font-semibold hover:opacity-95">
            <Download className="size-3.5" /> Download PDF
          </button>
        </div>
      </div>
    </AppShell>
  );
}