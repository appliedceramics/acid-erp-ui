import Navbar from "@/components/organisms/Navbar";
import QuickActions from "@/components/organisms/QuickActions";
import QuickStats from "@/components/organisms/QuickStats";
import Shortcuts from "@/components/organisms/Shortcuts";
import TaskOverview from "@/components/organisms/TaskOverview";
import AlertsGrid from "@/components/organisms/AlertsGrid";
import NewsList from "@/components/organisms/NewsList";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-[1600px] mx-auto px-4 md:px-6 py-6 space-y-6">
        <QuickActions />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <QuickStats />
          </div>
          <div className="lg:col-span-1">
            <Shortcuts />
          </div>
        </div>
        <TaskOverview />
        <AlertsGrid />
        <NewsList />
      </main>
    </div>
  );
}
