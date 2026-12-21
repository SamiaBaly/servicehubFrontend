
import ProviderDashboardLayout from "@/components/provider/dashboard/ProviderDashboardLayout";

export default function ProviderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ProviderDashboardLayout>{children}</ProviderDashboardLayout>;
}
