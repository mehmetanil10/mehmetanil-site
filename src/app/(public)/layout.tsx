import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { NewYearGreeting } from "@/components/layout/new-year-greeting";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <NewYearGreeting />
    </div>
  );
}
