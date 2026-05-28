import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { MobileNav } from "./MobileNav";

export function AppShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-muted/30 flex">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col pb-24 lg:pb-3 pr-0 lg:pr-3">
        <Topbar title={title} />
        <main className="flex-1 mt-3 mx-3 lg:ml-3">{children}</main>
      </div>
      <MobileNav />
    </div>
  );
}