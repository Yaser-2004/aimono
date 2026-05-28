import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Plus, Search, SlidersHorizontal, MoreVertical, FileSearch } from "lucide-react";
import { AppShell } from "@/components/app/AppShell";
import { useAssignmentStore } from "@/store/assignment-store";
import { useState } from "react";

export const Route = createFileRoute("/assignments/")({
  head: () => ({ meta: [{ title: "Assignments — VedaAI" }] }),
  component: AssignmentsPage,
});

function AssignmentsPage() {
  const assignments = useAssignmentStore((s) => s.assignments);
  const [q, setQ] = useState("");
  const list = assignments.filter((a) => a.title.toLowerCase().includes(q.toLowerCase()));

  return (
    <AppShell title="Assignment">
      {assignments.length === 0 ? <Empty /> : <List list={list} q={q} setQ={setQ} />}
    </AppShell>
  );
}

function Empty() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid place-items-center text-center py-12"
    >
      <div className="relative">
        <div className="size-44 rounded-full bg-muted grid place-items-center">
          <FileSearch className="size-16 text-muted-foreground" strokeWidth={1.25} />
        </div>
        <span className="absolute top-3 right-3 size-6 rounded-full bg-destructive/15 text-destructive grid place-items-center text-xs font-bold">×</span>
      </div>
      <h2 className="mt-8 text-xl font-semibold">No assignments yet</h2>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        Create your first assignment to start collecting and grading student submissions. You can set up rubrics, define marking criteria, and let AI assist with grading.
      </p>
      <Link
        to="/assignments/new"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink text-ink-foreground px-5 py-3 text-sm font-medium hover:opacity-95 transition shadow-lg"
      >
        <Plus className="size-4" /> Create Your First Assignment
      </Link>
    </motion.div>
  );
}

function List({
  list,
  q,
  setQ,
}: {
  list: { id: string; title: string; assignedOn: string; due: string }[];
  q: string;
  setQ: (v: string) => void;
}) {
  return (
    <div className="pb-24">
      <div className="rounded-2xl bg-card border border-border/60 p-5">
        <h1 className="text-2xl font-bold tracking-tight">Assignments</h1>
        <p className="text-sm text-muted-foreground">Manage and create assignments for your classes.</p>
        <div className="mt-4 flex flex-wrap gap-3 items-center justify-between">
          <button className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <SlidersHorizontal className="size-4" /> Filter By
          </button>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search Assignment"
              className="pl-9 pr-3 py-2 rounded-full bg-muted text-sm w-72 outline-none focus:ring-2 ring-primary/40"
            />
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {list.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            className="group rounded-2xl bg-card border border-border/60 p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            <div className="flex items-start justify-between">
              <h3 className="text-lg font-semibold">{a.title}</h3>
              <button className="opacity-60 hover:opacity-100">
                <MoreVertical className="size-4" />
              </button>
            </div>
            <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground">
              <span><b className="text-foreground">Assigned on:</b> {a.assignedOn}</span>
              <span><b className="text-foreground">Due:</b> {a.due}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="fixed bottom-28 lg:bottom-8 left-1/2 -translate-x-1/2 z-30">
        <Link
          to="/assignments/new"
          className="inline-flex items-center gap-2 rounded-full bg-ink text-ink-foreground px-5 py-3 text-sm font-medium shadow-xl hover:opacity-95"
        >
          <Plus className="size-4" /> Create Assignment
        </Link>
      </div>
    </div>
  );
}