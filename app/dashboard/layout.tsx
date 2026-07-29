import { redirect } from "next/navigation";
import { Navbar } from "@/components/shared/navbar";
import { DashboardSidebar } from "@/components/shared/dashboard-sidebar";
import { getCurrentUser } from "@/lib/session";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  // proxy.ts only decodes the token for routing/UX; this re-verifies against
  // the backend (the actual authorization boundary) before rendering anything.
  const user = await getCurrentUser();
  if (!user) {
    redirect("/auth/login");
  }

  return (
    <div className="flex min-h-svh flex-col">
      <Navbar user={user} />
      <div className="flex flex-1 flex-col md:flex-row">
        <DashboardSidebar role={user.role} />
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
