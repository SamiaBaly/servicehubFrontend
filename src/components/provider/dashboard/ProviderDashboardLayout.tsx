
"use client";

import { useState } from "react";
import ProviderSidebar from "./ProviderSidebar";
import ProviderNavbar from "./ProviderNavbar";

interface ProviderDashboardLayoutProps {
  children: React.ReactNode;
}

export default function ProviderDashboardLayout({
  children,
}: ProviderDashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="min-h-screen bg-base-200 lg:flex">
      <ProviderSidebar
        isOpen={sidebarOpen}
        onClose={closeSidebar}
      />

      <div className="min-w-0 flex-1">
        <ProviderNavbar
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
