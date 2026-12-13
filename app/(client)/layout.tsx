import GlobalDialog from "@/components/Dialog/DialogGlobal";
import Footer from "@/components/layouts/client/Footer";
import Header from "@/components/layouts/client/Header";
import { Toaster } from "sonner";


export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 bg-page">
      <Header/>
      <main className="min-h-screen mb-10">
        {children}
      </main>
      <GlobalDialog />
      <Toaster position="top-right" richColors />
      <Footer />
    </div>
  );
}