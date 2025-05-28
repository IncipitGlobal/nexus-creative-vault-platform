
import { Navigation } from "@/components/Navigation";
import { DashboardStats } from "@/components/dashboard/DashboardStats";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { PortfolioOverview } from "@/components/dashboard/PortfolioOverview";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Creative Command Center</h1>
          <p className="text-gray-600">Manage your intellectual property portfolio and creative collaborations</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <DashboardStats />
            <PortfolioOverview />
            <RecentActivity />
          </div>
          
          {/* Sidebar */}
          <div className="space-y-8">
            <QuickActions />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
