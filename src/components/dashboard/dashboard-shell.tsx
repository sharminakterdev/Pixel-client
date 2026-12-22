"use client";

import type { ReactNode } from "react";

import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";

import AppSidebar from "./app-sidebar";
import NavUser from "./nav-user";

import type { DashboardRole } from "./sidebar-config";

interface DashboardShellProps {
  role: DashboardRole;
  children: ReactNode;
}

export default function DashboardShell({
  role,
  children,
}: DashboardShellProps) {
  return (
    <SidebarProvider>
      <AppSidebar role={role} />

      <SidebarInset>
        <header className="flex h-16 items-center justify-between border-b bg-white px-4">
          <div className="flex items-center gap-3">
            <SidebarTrigger />

            <h1 className="text-lg font-semibold">
              PixelMart Dashboard
            </h1>
          </div>

          <div className="w-64 max-w-[60%]">
            <NavUser role={role} />
          </div>
        </header>

        <main className="flex-1 bg-gray-50 p-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}