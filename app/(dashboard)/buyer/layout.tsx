
import DashboardShell from "@/components/dashboard/DashboardShell";

export default function PlannerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardShell
      userType="buyer"
      userName="Adaeze"
      pageTitle="Dashboard"
    >
      {children}
    </DashboardShell>
  );
}

