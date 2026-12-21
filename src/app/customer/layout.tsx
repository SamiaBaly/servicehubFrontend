
import CustomerDashboardLayout from "@/components/customer/dashboard/CustomerDashboardLayout";

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CustomerDashboardLayout>
      {children}
    </CustomerDashboardLayout>
  );
}
