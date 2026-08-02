import { redirect } from "next/navigation";
import { Navbar } from "@/components/shared/navbar";
import { DashboardSidebar } from "@/components/shared/dashboard-sidebar";
import { Footer } from "@/components/shared/footer";
import { getCurrentUser } from "@/lib/session";

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/auth/login");
  }

  return (
    <div className="flex min-h-svh flex-col">
      <Navbar user={user} />
      <div className="flex flex-1 flex-col md:flex-row">
        <DashboardSidebar role={user.role} />
        <div className="flex min-w-0 flex-1 flex-col">
          <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
          <Footer compact />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
