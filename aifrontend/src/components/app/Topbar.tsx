import { ArrowLeft, Bell, ChevronDown, LayoutGrid } from "lucide-react";
import { useRouter } from "@tanstack/react-router";

export function Topbar({ title }: { title: string }) {
  const router = useRouter();
  return (
    <header className="sticky top-3 z-30 mx-3 mt-3 flex items-center justify-between gap-3 rounded-2xl bg-card/80 backdrop-blur border border-border/60 shadow-sm px-3 py-2.5">
      <div className="flex items-center gap-3">
        <button
          onClick={() => router.history.back()}
          className="size-9 grid place-items-center rounded-full hover:bg-muted transition"
          aria-label="Back"
        >
          <ArrowLeft className="size-4" />
        </button>
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <LayoutGrid className="size-4" />
          {title}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button className="relative size-9 grid place-items-center rounded-full hover:bg-muted transition">
          <Bell className="size-4" />
          <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-primary ring-2 ring-card" />
        </button>
        <button className="flex items-center gap-2 rounded-full pl-1 pr-3 py-1 hover:bg-muted transition">
          <div className="size-7 rounded-full bg-gradient-to-br from-amber-200 to-orange-400" />
          <span className="text-sm font-medium">John Doe</span>
          <ChevronDown className="size-4 text-muted-foreground" />
        </button>
      </div>
    </header>
  );
}