import type { ReactNode } from "react";
import { notFound } from "next/navigation";

import DashboardShell from "@/components/dashboard/dashboard-shell";
import type { DashboardRole } from "@/components/dashboard/sidebar-config";

export const instant = false;

export default async function DashboardLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ role: string }>;
}) {
  const { role } = await params;

  const allowedRoles: DashboardRole[] = [
    "admin",
    "seller",
    "buyer",
  ];

  if (!allowedRoles.includes(role as DashboardRole)) {
    notFound();
  }

  return (
    <DashboardShell role={role as DashboardRole}>
      {children}
    </DashboardShell>
  );
}