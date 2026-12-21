
import AdminDashboardLayout from "@/components/admin/dashboard/AdminDashboardLayout";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({
  children,
}: AdminLayoutProps) {
  return (
    <AdminDashboardLayout>
      {children}
    </AdminDashboardLayout>
  );
}
