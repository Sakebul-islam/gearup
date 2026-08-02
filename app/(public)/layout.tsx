import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { getCurrentUser } from "@/lib/session";

const PublicLayout = async ({ children }: { children: React.ReactNode }) => {
  const user = await getCurrentUser();

  return (
    <div className="flex min-h-svh flex-col">
      <Navbar user={user} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};

export default PublicLayout;
