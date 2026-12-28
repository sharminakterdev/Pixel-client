import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "@/lib/server-session";
import { isDashboardRole } from "@/components/dashboard/sidebar-config";

export default async function ProfilePage() {
  const session = await getServerSession();
  if (!session) redirect("/login");

  const { user } = session;
  const role = user.role;

  return (
    <main className="min-h-[70vh] bg-gray-50 px-4 py-12">
      <section className="mx-auto max-w-2xl rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
        <div className="mt-6 flex items-center gap-4">
          {user.image ? (
            <img
              src={user.image}
              alt=""
              className="h-16 w-16 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-100 text-xl font-bold text-orange-700">
              {user.name.charAt(0).toUpperCase()}
            </div>
          )}
          <div>
            <p className="font-semibold text-gray-900">{user.name}</p>
            <p className="text-sm text-gray-600">{user.email}</p>
            <p className="mt-1 text-xs capitalize text-gray-500">
              {isDashboardRole(role) ? role : "Account"}
            </p>
          </div>
        </div>
        {isDashboardRole(role) && (
          <Link
            href={
              role === "buyer" || role === "seller"
                ? `/dashboard/${role}/profile`
                : `/dashboard/${role}`
            }
            className="mt-8 inline-flex rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
          >
            Manage account
          </Link>
        )}
      </section>
    </main>
  );
}
