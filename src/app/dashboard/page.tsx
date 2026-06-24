// Dashboard Page — uses DashboardTemplate
import DashboardTemplate from "@/components/templates/DashboardTemplate";

export const metadata = {
  title: "Sales Dashboard | Analytics Overview",
  description:
    "Interactive sales analytics dashboard with charts, filters, and data visualization for 2022-2024 retail sales data.",
};

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <DashboardTemplate />
      </div>
    </main>
  );
}
