
"use client";

import { useState } from "react";
import CustomerNavbar from "./CustomerNavbar";
import CustomerSidebar from "./CustomerSidebar";

export default function CustomerDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-base-200/50">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <CustomerSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Right Content */}
        <div className="flex min-w-0 flex-1 flex-col">
          <CustomerNavbar
            onMenuClick={() => setSidebarOpen(true)}
          />

          <main className="min-w-0 flex-1">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
