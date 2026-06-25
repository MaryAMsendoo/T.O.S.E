
import DashboardShell from "@/components/dashboard/DashboardShell";

export default function PlannerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardShell
      userType="planner"
      userName="Adaeze"
      pageTitle="Dashboard"
    >
      {children}
    </DashboardShell>
  );
}
