
import DashboardShell from "@/components/dashboard/DashboardShell";

export default function PlannerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardShell
      userType="artist"
      userName="Adaeze"
      pageTitle="Dashboard"
    >
      {children}
    </DashboardShell>
  );
}

