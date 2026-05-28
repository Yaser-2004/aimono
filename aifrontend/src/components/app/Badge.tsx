import { cn } from "@/lib/utils";

export function DifficultyBadge({ level }: { level: "Easy" | "Medium" | "Hard" }) {
  const styles = {
    Easy: "bg-success/15 text-[oklch(0.4_0.12_150)]",
    Medium: "bg-warning/25 text-[oklch(0.4_0.12_70)]",
    Hard: "bg-destructive/15 text-destructive",
  } as const;
  return (
    <span className={cn("text-[10px] font-semibold rounded-full px-2 py-0.5 uppercase tracking-wide", styles[level])}>
      {level}
    </span>
  );
}

export function MarksBadge({ marks }: { marks: number }) {
  return (
    <span className="text-[10px] font-semibold rounded-full px-2 py-0.5 bg-ink/5 text-ink uppercase tracking-wide">
      {marks} {marks === 1 ? "Mark" : "Marks"}
    </span>
  );
}