import type { ReactNode } from "react";
import { Sidebar } from "@/components/sidebar";

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-[#f7f7f5]">
      <Sidebar />
      <main className="min-h-screen pb-28 md:ml-60 md:pb-0">
        <div className="mx-auto w-full max-w-[1600px] px-6 py-10 sm:px-8 md:px-8 md:py-10 lg:px-10 xl:px-12">
          {children}
        </div>
      </main>
    </div>
  );
}
