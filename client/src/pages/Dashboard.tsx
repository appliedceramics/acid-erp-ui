import Navbar from "@/components/organisms/Navbar";
import TaskOverview from "@/components/organisms/TaskOverview";
import AlertsGrid from "@/components/organisms/AlertsGrid";
import NewsList from "@/components/organisms/NewsList";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8 space-y-8">
        <TaskOverview />
        <AlertsGrid />
        <NewsList />
      </main>
    </div>
  );
}
