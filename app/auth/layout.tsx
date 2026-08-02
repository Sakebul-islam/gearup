import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { getCurrentUser } from "@/lib/session";

const AuthLayout = async ({ children }: { children: React.ReactNode }) => {
  const user = await getCurrentUser();

  return (
    <div className="flex min-h-svh flex-col">
      <Navbar user={user} />
      <main className="flex flex-1 items-center justify-center px-4 py-10">{children}</main>
      <Footer compact />
    </div>
  );
};

export default AuthLayout;
