import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import {
  UploadCloud,
  Calendar,
  Plus,
  Minus,
  X,
  Mic,
  ArrowLeft,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { AppShell } from "@/components/app/AppShell";
import { useAssignmentStore } from "@/store/assignment-store";

export const Route = createFileRoute("/assignments/new")({
  head: () => ({ meta: [{ title: "Create Assignment — VedaAI" }] }),
  component: CreatePage,
});

const TYPE_OPTIONS = [
  "Multiple Choice Questions",
  "Short Questions",
  "Long Answer",
  "Diagram/Graph-Based Questions",
  "Numerical Problems",
];

function CreatePage() {
  const nav = useNavigate();
  const { form, setForm, addType, removeType, updateType } = useAssignmentStore();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [drag, setDrag] = useState(false);

  const totals = useMemo(() => {
    const q = form.questionTypes.reduce((s, r) => s + (r.count || 0), 0);
    const m = form.questionTypes.reduce((s, r) => s + (r.count || 0) * (r.marks || 0), 0);
    return { q, m };
  }, [form.questionTypes]);

  const valid =
    form.title.trim() &&
    form.subject.trim() &&
    form.className.trim() &&
    form.dueDate.trim() &&
    form.questionTypes.length > 0 &&
    form.questionTypes.every((r) => r.count > 0 && r.marks > 0);

  function validate() {
    const e: Record<string, string> = {};
    if (!form.title.trim()) e.title = "Title is required";
    if (!form.subject.trim()) e.subject = "Subject is required";
    if (!form.className.trim()) e.className = "Class is required";
    if (!form.dueDate.trim()) e.dueDate = "Due date is required";
    if (form.questionTypes.some((r) => r.count <= 0 || r.marks <= 0))
      e.types = "Counts and marks must be positive";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function onNext() {
    if (!validate()) return;
    nav({ to: "/assignments/generate" });
  }

  function onFile(f: File | undefined) {
    if (f) setForm({ fileName: f.name });
  }

  return (
    <AppShell title="Assignment">
      <div className="max-w-3xl mx-auto pb-32">
        {/* Step indicator */}
        <div className="rounded-2xl bg-card border border-border/60 p-5">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-success" />
            <h1 className="text-xl font-bold">Create Assignment</h1>
          </div>
          <p className="text-sm text-muted-foreground ml-5">Set up a new assignment for your students</p>
          <div className="mt-4 flex gap-2">
            <div className="h-1 flex-1 rounded-full bg-foreground" />
            <div className="h-1 flex-1 rounded-full bg-muted" />
            <div className="h-1 flex-1 rounded-full bg-muted" />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 rounded-2xl bg-card border border-border/60 p-6 space-y-6"
        >
          <div>
            <h2 className="text-lg font-semibold">Assignment Details</h2>
            <p className="text-sm text-muted-foreground">Basic information about your assignment</p>
          </div>

          {/* Title / Subject / Class */}
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Title" error={errors.title}>
              <input
                value={form.title}
                onChange={(e) => setForm({ title: e.target.value })}
                placeholder="e.g. Quiz on Electricity"
                className="input"
              />
            </Field>
            <Field label="Subject" error={errors.subject}>
              <input
                value={form.subject}
                onChange={(e) => setForm({ subject: e.target.value })}
                placeholder="e.g. Science"
                className="input"
              />
            </Field>
            <Field label="Class" error={errors.className}>
              <input
                value={form.className}
                onChange={(e) => setForm({ className: e.target.value })}
                placeholder="e.g. 8th"
                className="input"
              />
            </Field>
            <Field label="Due Date" error={errors.dueDate}>
              <div className="relative">
                <input
                  type="date"
                  value={form.dueDate}
                  onChange={(e) => setForm({ dueDate: e.target.value })}
                  className="input pr-10"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
              </div>
            </Field>
          </div>

          {/* Upload */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDrag(true);
            }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDrag(false);
              onFile(e.dataTransfer.files?.[0]);
            }}
            className={`rounded-2xl border-2 border-dashed p-8 text-center transition-colors ${
              drag ? "border-primary bg-primary/5" : "border-border"
            }`}
          >
            <UploadCloud className="mx-auto size-7 text-muted-foreground" />
            <p className="mt-2 text-sm font-medium">
              {form.fileName ?? "Choose a file or drag & drop it here"}
            </p>
            <p className="text-xs text-muted-foreground">JPEG, PNG, PDF, TXT upto 10MB</p>
            <label className="mt-3 inline-flex cursor-pointer rounded-full bg-secondary px-4 py-1.5 text-xs font-medium border border-border hover:bg-muted">
              Browse Files
              <input
                type="file"
                className="hidden"
                accept=".pdf,.txt,image/*"
                onChange={(e) => onFile(e.target.files?.[0] ?? undefined)}
              />
            </label>
          </div>

          {/* Question Types */}
          <div>
            <div className="grid grid-cols-12 gap-2 text-[11px] font-medium text-muted-foreground uppercase tracking-wide mb-2 px-1">
              <div className="col-span-6">Question Type</div>
              <div className="col-span-3 text-center">No. of Questions</div>
              <div className="col-span-3 text-center">Marks</div>
            </div>
            <div className="space-y-2">
              {form.questionTypes.map((row) => (
                <div key={row.id} className="grid grid-cols-12 gap-2 items-center">
                  <select
                    value={row.type}
                    onChange={(e) => updateType(row.id, { type: e.target.value })}
                    className="col-span-6 input"
                  >
                    {TYPE_OPTIONS.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                  <Stepper
                    value={row.count}
                    onChange={(v) => updateType(row.id, { count: v })}
                    className="col-span-3"
                  />
                  <div className="col-span-2">
                    <Stepper
                      value={row.marks}
                      onChange={(v) => updateType(row.id, { marks: v })}
                    />
                  </div>
                  <button
                    onClick={() => removeType(row.id)}
                    className="col-span-1 grid place-items-center size-8 mx-auto rounded-full hover:bg-muted text-muted-foreground"
                    aria-label="Remove"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              ))}
            </div>

            <button
              onClick={addType}
              className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-foreground"
            >
              <span className="grid place-items-center size-7 rounded-full bg-ink text-ink-foreground">
                <Plus className="size-4" />
              </span>
              Add Question Type
            </button>
            {errors.types && <p className="text-xs text-destructive mt-2">{errors.types}</p>}

            <div className="mt-4 text-right text-sm">
              <div>Total Questions : <b>{totals.q}</b></div>
              <div>Total Marks : <b>{totals.m}</b></div>
            </div>
          </div>

          {/* Difficulty distribution */}
          <div>
            <h3 className="text-sm font-semibold mb-3">Difficulty Distribution</h3>
            <div className="grid grid-cols-3 gap-3">
              {(["easy", "medium", "hard"] as const).map((k) => (
                <div key={k} className="rounded-xl border border-border p-3">
                  <div className="text-xs uppercase font-medium text-muted-foreground">{k}</div>
                  <div className="flex items-center gap-2 mt-2">
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={form.difficulty[k]}
                      onChange={(e) =>
                        setForm({
                          difficulty: { ...form.difficulty, [k]: Number(e.target.value) },
                        })
                      }
                      className="flex-1 accent-[oklch(0.68_0.19_38)]"
                    />
                    <span className="w-10 text-right text-sm font-semibold">
                      {form.difficulty[k]}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Instructions */}
          <div>
            <label className="text-sm font-medium">Additional Information (For better output)</label>
            <div className="mt-2 relative">
              <textarea
                rows={3}
                value={form.instructions}
                onChange={(e) => setForm({ instructions: e.target.value })}
                placeholder="e.g. Generate a question paper for 3 hour exam duration..."
                className="input resize-none"
              />
              <Mic className="absolute right-3 bottom-3 size-4 text-muted-foreground" />
            </div>
          </div>
        </motion.div>

        {/* Sticky action bar */}
        <div className="mt-4 flex items-center justify-between">
          <button
            onClick={() => nav({ to: "/assignments" })}
            className="inline-flex items-center gap-2 rounded-full bg-secondary border border-border px-4 py-2.5 text-sm font-medium hover:bg-muted"
          >
            <ArrowLeft className="size-4" /> Previous
          </button>
          <motion.button
            whileTap={{ scale: 0.97 }}
            disabled={!valid}
            onClick={onNext}
            className="inline-flex items-center gap-2 rounded-full bg-ink text-ink-foreground px-5 py-2.5 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-95 shadow-lg"
          >
            <Sparkles className="size-4 text-primary" />
            Generate
            <ArrowRight className="size-4" />
          </motion.button>
        </div>
      </div>
    </AppShell>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <div className="mt-1.5">{children}</div>
      {error && <span className="text-xs text-destructive mt-1 inline-block">{error}</span>}
    </label>
  );
}

function Stepper({
  value,
  onChange,
  className = "",
}: {
  value: number;
  onChange: (v: number) => void;
  className?: string;
}) {
  return (
    <div className={`flex items-center justify-center gap-2 rounded-full border border-border bg-card px-2 py-1 ${className}`}>
      <button
        type="button"
        onClick={() => onChange(Math.max(0, value - 1))}
        className="grid place-items-center size-6 rounded-full hover:bg-muted text-muted-foreground"
      >
        <Minus className="size-3.5" />
      </button>
      <span className="w-6 text-center text-sm font-semibold tabular-nums">{value}</span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        className="grid place-items-center size-6 rounded-full hover:bg-muted text-muted-foreground"
      >
        <Plus className="size-3.5" />
      </button>
    </div>
  );
}