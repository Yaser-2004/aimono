import { LayoutGrid, FileText, Library, Sparkles } from "lucide-react";
import { useLocation } from "@tanstack/react-router";

const items = [
  { to: "/", label: "Home", icon: LayoutGrid },
  { to: "/assignments", label: "Assignments", icon: FileText },
  { to: "/library", label: "Library", icon: Library },
  { to: "/toolkit", label: "AI Toolkit", icon: Sparkles },
];

export function MobileNav() {
  const loc = useLocation();
  return (
    <nav className="lg:hidden fixed bottom-3 left-3 right-3 z-40 rounded-2xl bg-ink text-ink-foreground shadow-[0_20px_60px_-20px_rgba(0,0,0,0.4)] px-2 py-2 flex items-center justify-around">
      {items.map((it) => {
        const active =
          it.to === "/" ? loc.pathname === "/" : loc.pathname.startsWith(it.to);
        const Icon = it.icon;
        return (
          <a
            key={it.to}
            href={it.to}
            className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl data-[active=true]:bg-white/10"
            data-active={active}
          >
            <Icon className={`size-4 ${active ? "text-primary" : "opacity-70"}`} />
            <span className="text-[10px] font-medium opacity-80">{it.label}</span>
          </a>
        );
      })}
    </nav>
  );
}