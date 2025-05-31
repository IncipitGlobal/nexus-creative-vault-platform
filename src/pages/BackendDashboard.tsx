import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Palette, 
  DollarSign, 
  Users, 
  FileText, 
  Receipt, 
  Wallet, 
  BarChart3, 
  Settings, 
  UserPlus, 
  Bell, 
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Search,
  Plus,
  TrendingUp,
  TrendingDown,
  Activity,
  Calendar
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

const BackendDashboard = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard');

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
    { id: 'ip-portfolio', label: 'IP Portfolio', icon: Palette, badge: '12' },
    { id: 'create-listing', label: 'Create IP Listing', icon: Plus, badge: 'New' },
    { id: 'market-valuations', label: 'Market Valuations', icon: DollarSign, badge: null },
    { id: 'co-creation', label: 'Co-Creation Projects', icon: Users, badge: '3' },
    { id: 'agreements', label: 'Agreements & Contracts', icon: FileText, badge: null },
    { id: 'invoices', label: 'Invoices & Proposals', icon: Receipt, badge: '5' },
    { id: 'wallet', label: 'Wallet & Transactions', icon: Wallet, badge: null },
    { id: 'analytics', label: 'Analytics & Reports', icon: BarChart3, badge: null },
    { id: 'settings', label: 'Settings', icon: Settings, badge: null },
    { id: 'team', label: 'Team Management', icon: UserPlus, badge: null },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: '8' },
    { id: 'resources', label: 'Resources & Help', icon: BookOpen, badge: null },
  ];

  const kpiData = [
    {
      title: 'Total IP Assets',
      value: '147',
      change: '+12%',
      trend: 'up',
      icon: Palette,
      color: 'text-blue-600'
    },
    {
      title: 'Portfolio Value',
      value: '$2.4M',
      change: '+8.2%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      title: 'Monthly Revenue',
      value: '$45.2K',
      change: '+15.3%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-purple-600'
    },
    {
      title: 'Active Projects',
      value: '23',
      change: '-2%',
      trend: 'down',
      icon: Activity,
      color: 'text-orange-600'
    },
    {
      title: 'Pending Agreements',
      value: '8',
      change: '+4',
      trend: 'up',
      icon: FileText,
      color: 'text-red-600'
    },
    {
      title: 'Wallet Balance',
      value: '$12.8K',
      change: '+$2.1K',
      trend: 'up',
      icon: Wallet,
      color: 'text-indigo-600'
    }
  ];

  const recentActivities = [
    { type: 'license', message: 'New license agreement signed with TechCorp', time: '2 hours ago' },
    { type: 'payment', message: 'Payment received: $5,000 for Music Track #124', time: '4 hours ago' },
    { type: 'project', message: 'Co-creation project "Digital Art Series" updated', time: '6 hours ago' },
    { type: 'valuation', message: 'Portfolio valuation increased by 8.2%', time: '1 day ago' },
  ];

  const handleCreateListing = () => {
    window.location.href = '/ip-listing';
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className={`bg-white shadow-lg transition-all duration-300 ${sidebarCollapsed ? 'w-16' : 'w-64'}`}>
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            {!sidebarCollapsed && (
              <div>
                <h1 className="text-xl font-bold text-gray-900">IGL Nexus</h1>
                <p className="text-sm text-gray-500">Backend Dashboard</p>
              </div>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="ml-auto"
            >
              {sidebarCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {/* User Profile */}
        {!sidebarCollapsed && (
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                JD
              </div>
              <div>
                <p className="font-medium text-gray-900">John Doe</p>
                <p className="text-sm text-gray-500">Creator</p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="p-2">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center px-3 py-2 rounded-lg text-left transition-colors ${
                  activeSection === item.id 
                    ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                {!sidebarCollapsed && (
                  <>
                    <span className="ml-3 flex-1">{item.label}</span>
                    {item.badge && (
                      <Badge variant="secondary" className="ml-auto">
                        {item.badge}
                      </Badge>
                    )}
                  </>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navigation */}
        <header className="bg-white shadow-sm border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
              <nav className="text-sm text-gray-500">
                Home / Dashboard
              </nav>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input 
                  placeholder="Search..." 
                  className="pl-10 w-64"
                />
              </div>
              
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Quick Create
              </Button>
              
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-4 w-4" />
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                  3
                </Badge>
              </Button>
              
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                JD
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 p-6">
          {/* Welcome Section */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Welcome back, John! 👋
            </h3>
            <p className="text-gray-600">
              Last login: Today at 2:30 PM
            </p>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {kpiData.map((kpi, index) => {
              const Icon = kpi.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-600">
                      {kpi.title}
                    </CardTitle>
                    <Icon className={`h-4 w-4 ${kpi.color}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-gray-900 mb-1">
                      {kpi.value}
                    </div>
                    <div className="flex items-center text-sm">
                      {kpi.trend === 'up' ? (
                        <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                      ) : (
                        <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                      )}
                      <span className={kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'}>
                        {kpi.change}
                      </span>
                      <span className="text-gray-500 ml-1">from last month</span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Quick Actions and Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <Button 
                    variant="outline" 
                    className="h-20 flex flex-col bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200 hover:from-blue-100 hover:to-blue-200"
                    onClick={handleCreateListing}
                  >
                    <Plus className="h-6 w-6 mb-2 text-blue-600" />
                    <span className="text-blue-900 font-medium">Create IP Listing</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col">
                    <FileText className="h-6 w-6 mb-2" />
                    Create Agreement
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col">
                    <Receipt className="h-6 w-6 mb-2" />
                    Generate Invoice
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col">
                    <BarChart3 className="h-6 w-6 mb-2" />
                    View Analytics
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900">{activity.message}</p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Upcoming Deadlines */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Upcoming Deadlines & Reminders
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div>
                    <p className="font-medium text-gray-900">License Renewal - Music Track #45</p>
                    <p className="text-sm text-gray-600">Due in 3 days</p>
                  </div>
                  <Badge variant="secondary">High Priority</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div>
                    <p className="font-medium text-gray-900">Co-creation Project Review</p>
                    <p className="text-sm text-gray-600">Due next week</p>
                  </div>
                  <Badge variant="outline">Medium</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default BackendDashboard;
