import Navbar from "@/components/organisms/Navbar";
import SubHeader from "@/components/organisms/SubHeader";

export default function Reporting() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <SubHeader />
      <main className="max-w-[1600px] mx-auto px-4 md:px-6 py-6">
        <h1 className="text-3xl font-bold mb-4">Reporting</h1>
        <p className="text-muted-foreground">Reports and analytics coming soon...</p>
      </main>
    </div>
  );
}
