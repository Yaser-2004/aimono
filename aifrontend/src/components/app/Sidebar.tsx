import { useLocation } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  LayoutGrid,
  Users,
  FileText,
  Wrench,
  Library,
  Settings,
  Sparkles,
} from "lucide-react";
import { useAssignmentStore } from "@/store/assignment-store";

const nav: { to: string; label: string; icon: typeof LayoutGrid; badgeKey?: string }[] = [
  { to: "/", label: "Home", icon: LayoutGrid },
  { to: "/groups", label: "My Groups", icon: Users },
  { to: "/assignments", label: "Assignments", icon: FileText, badgeKey: "assignments" },
  { to: "/toolkit", label: "AI Teacher's Toolkit", icon: Wrench },
  { to: "/library", label: "My Library", icon: Library },
];

export function Sidebar() {
  const location = useLocation();
  const count = useAssignmentStore((s) => s.assignments.length);

  return (
    <aside className="hidden lg:flex h-[calc(100vh-1.5rem)] sticky top-3 ml-3 w-[260px] flex-col rounded-3xl bg-card shadow-[0_8px_30px_-12px_rgba(0,0,0,0.12)] border border-border/60 p-4">
      <div className="flex items-center gap-2 px-2 py-2">
        <div className="size-9 rounded-xl bg-gradient-to-br from-primary to-[oklch(0.58_0.22_30)] grid place-items-center text-primary-foreground font-bold">
          V
        </div>
        <span className="text-xl font-bold tracking-tight">VedaAI</span>
      </div>

      <a
        href="/assignments/new"
        className="mt-4 group relative flex items-center justify-center gap-2 rounded-full bg-ink text-ink-foreground px-4 py-3 text-sm font-medium border border-primary/60 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)] hover:shadow-[0_10px_30px_-10px_oklch(0.68_0.19_38_/_0.5)] transition-all"
      >
        <Sparkles className="size-4 text-primary" />
        Create Assignment
      </a>

      <nav className="mt-6 flex flex-col gap-1">
        {nav.map((item) => {
          const active =
            item.to === "/"
              ? location.pathname === "/"
              : location.pathname.startsWith(item.to);
          const Icon = item.icon;
          return (
            <a
              key={item.to}
              href={item.to}
              className="relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors data-[active=true]:text-foreground data-[active=true]:bg-muted"
              data-active={active}
            >
              {active && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-xl bg-muted -z-10"
                  transition={{ type: "spring", stiffness: 400, damping: 35 }}
                />
              )}
              <Icon className="size-4" />
              <span className="flex-1">{item.label}</span>
              {item.badgeKey === "assignments" && count > 0 && (
                <span className="text-[10px] font-bold rounded-full bg-primary text-primary-foreground px-1.5 py-0.5 min-w-5 text-center">
                  {count}
                </span>
              )}
            </a>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-col gap-3">
        <a
          href="/settings"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
        >
          <Settings className="size-4" />
          Settings
        </a>
        <div className="flex items-center gap-3 rounded-2xl bg-muted/50 p-2.5">
          <div className="size-10 rounded-full bg-gradient-to-br from-amber-200 to-orange-300 grid place-items-center text-sm font-bold text-amber-900">
            D
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold">Delhi Public School</div>
            <div className="text-xs text-muted-foreground">Bokaro Steel City</div>
          </div>
        </div>
      </div>
    </aside>
  );
}