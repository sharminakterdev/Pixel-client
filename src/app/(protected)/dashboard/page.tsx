import { redirect } from "next/navigation";
import { getServerSession } from "@/lib/server-session";
import { isDashboardRole } from "@/components/dashboard/sidebar-config";

export default async function DashboardRedirectPage() {
  const session = await getServerSession();
  if (!session) redirect("/login");

  const role = session.user.role;
  if (!isDashboardRole(role)) redirect("/unauthorized");

  redirect(`/dashboard/${role}`);
}
