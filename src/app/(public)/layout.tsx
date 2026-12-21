
import { Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Suspense
        fallback={
          <div className="h-20 border-b border-base-300 bg-base-100" />
        }
      >
        <Navbar />
      </Suspense>

      <main className="min-h-screen">
        {children}
      </main>

      <Footer />
    </>
  );
}
