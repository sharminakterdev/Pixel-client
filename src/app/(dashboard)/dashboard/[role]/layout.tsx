import type { ReactNode } from "react";
import { notFound, redirect } from "next/navigation";

import DashboardShell from "@/components/dashboard/dashboard-shell";
import { isDashboardRole } from "@/components/dashboard/sidebar-config";
import { getServerSession } from "@/lib/server-session";

export const instant = false;

export default async function DashboardLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ role: string }>;
}) {
  const { role } = await params;

  if (!isDashboardRole(role)) notFound();

  const session = await getServerSession();
  if (!session) redirect("/login");

  const userRole = session.user.role;
  if (!isDashboardRole(userRole)) redirect("/unauthorized");
  if (role !== userRole) redirect(`/dashboard/${userRole}`);

  return (
    <DashboardShell role={role}>{children}</DashboardShell>
  );
}