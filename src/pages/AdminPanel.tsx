
import React, { useState } from 'react';
import { 
  Shield, 
  Users, 
  Palette, 
  DollarSign, 
  BarChart3, 
  Settings, 
  Lock, 
  Mail, 
  Wrench, 
  FileText, 
  AlertTriangle, 
  HelpCircle,
  Search,
  Filter,
  Download,
  Eye,
  UserCheck,
  UserX,
  TrendingUp,
  Server,
  Database,
  Activity
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const AdminPanel = () => {
  const [activeSection, setActiveSection] = useState('dashboard');

  const adminSidebarItems = [
    { id: 'dashboard', label: 'Admin Dashboard', icon: Shield, badge: null },
    { id: 'users', label: 'User Management', icon: Users, badge: '1.2K' },
    { id: 'content', label: 'IP Content Moderation', icon: Palette, badge: '45' },
    { id: 'financial', label: 'Financial Management', icon: DollarSign, badge: null },
    { id: 'analytics', label: 'Platform Analytics', icon: BarChart3, badge: null },
    { id: 'settings', label: 'System Settings', icon: Settings, badge: null },
    { id: 'security', label: 'Security & Compliance', icon: Lock, badge: '3' },
    { id: 'communications', label: 'Communications', icon: Mail, badge: null },
    { id: 'developer', label: 'Developer Tools', icon: Wrench, badge: null },
    { id: 'audit', label: 'Audit Logs', icon: FileText, badge: null },
    { id: 'alerts', label: 'Alerts & Monitoring', icon: AlertTriangle, badge: '12' },
    { id: 'support', label: 'Support Tickets', icon: HelpCircle, badge: '28' },
  ];

  const systemMetrics = [
    {
      title: 'Total Users',
      value: '1,247',
      change: '+8.2%',
      icon: Users,
      color: 'text-blue-600'
    },
    {
      title: 'Active Sessions',
      value: '342',
      change: '+12%',
      icon: Activity,
      color: 'text-green-600'
    },
    {
      title: 'Total Revenue',
      value: '$124.5K',
      change: '+15.3%',
      icon: DollarSign,
      color: 'text-purple-600'
    },
    {
      title: 'System Health',
      value: '98.9%',
      change: '+0.1%',
      icon: Server,
      color: 'text-emerald-600'
    },
    {
      title: 'API Requests',
      value: '45.2K',
      change: '+22%',
      icon: Database,
      color: 'text-orange-600'
    },
    {
      title: 'Support Tickets',
      value: '28',
      change: '-5%',
      icon: HelpCircle,
      color: 'text-red-600'
    }
  ];

  const recentUsers = [
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', status: 'Active', joinDate: '2024-01-15', role: 'Creator' },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', status: 'Pending', joinDate: '2024-01-14', role: 'Buyer' },
    { id: 3, name: 'Carol Davis', email: 'carol@example.com', status: 'Active', joinDate: '2024-01-13', role: 'Creator' },
    { id: 4, name: 'David Wilson', email: 'david@example.com', status: 'Suspended', joinDate: '2024-01-12', role: 'Buyer' },
  ];

  const contentQueue = [
    { id: 1, title: 'Digital Art Collection #1', creator: 'Alice Johnson', type: 'Art', status: 'Pending Review', submitted: '2 hours ago' },
    { id: 2, title: 'Music Track - Electronic Beat', creator: 'Bob Producer', type: 'Music', status: 'Under Review', submitted: '4 hours ago' },
    { id: 3, title: 'Photography Series - Nature', creator: 'Carol Photos', type: 'Photography', status: 'Flagged', submitted: '6 hours ago' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Admin Sidebar */}
      <div className="w-64 bg-gray-900 text-white">
        {/* Header */}
        <div className="p-4 border-b border-gray-700">
          <div className="flex items-center space-x-2">
            <Shield className="h-8 w-8 text-red-500" />
            <div>
              <h1 className="text-lg font-bold">IGL Nexus Admin</h1>
              <p className="text-xs text-gray-400">System Control Panel</p>
            </div>
          </div>
        </div>

        {/* Admin Profile */}
        <div className="p-4 border-b border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white font-semibold">
              SA
            </div>
            <div>
              <p className="font-medium">Super Admin</p>
              <p className="text-xs text-gray-400">Full Access</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-2">
          {adminSidebarItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center px-3 py-2 rounded-lg text-left transition-colors ${
                  activeSection === item.id 
                    ? 'bg-red-600 text-white' 
                    : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                <span className="ml-3 flex-1">{item.label}</span>
                {item.badge && (
                  <Badge variant="destructive" className="ml-auto">
                    {item.badge}
                  </Badge>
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
              <h2 className="text-2xl font-bold text-gray-900">Admin Dashboard</h2>
              <Badge variant="destructive">Super Admin Access</Badge>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input 
                  placeholder="Search users, content..." 
                  className="pl-10 w-64"
                />
              </div>
              
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
              
              <Button variant="outline" size="sm">
                <AlertTriangle className="h-4 w-4 mr-2" />
                System Alerts
              </Button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 p-6">
          {/* System Status Alert */}
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
              <p className="text-green-800 font-medium">All systems operational</p>
              <p className="text-green-600 ml-4 text-sm">Last updated: 5 minutes ago</p>
            </div>
          </div>

          {/* System Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {systemMetrics.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-600">
                      {metric.title}
                    </CardTitle>
                    <Icon className={`h-4 w-4 ${metric.color}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-gray-900 mb-1">
                      {metric.value}
                    </div>
                    <div className="flex items-center text-sm">
                      <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                      <span className="text-green-600">{metric.change}</span>
                      <span className="text-gray-500 ml-1">from last period</span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Recent Users */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Recent User Registrations</CardTitle>
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-2" />
                  View All
                </Button>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-sm text-gray-500">{user.email}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={
                              user.status === 'Active' ? 'default' : 
                              user.status === 'Pending' ? 'secondary' : 'destructive'
                            }
                          >
                            {user.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{user.role}</TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button variant="ghost" size="sm">
                              <UserCheck className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <UserX className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Content Moderation Queue */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Content Moderation Queue</CardTitle>
                <Badge variant="secondary">45 Pending</Badge>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {contentQueue.map((item) => (
                    <div key={item.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-medium text-gray-900">{item.title}</h4>
                          <p className="text-sm text-gray-600">by {item.creator}</p>
                          <div className="flex items-center space-x-2 mt-2">
                            <Badge variant="outline">{item.type}</Badge>
                            <Badge 
                              variant={
                                item.status === 'Flagged' ? 'destructive' : 'secondary'
                              }
                            >
                              {item.status}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <UserCheck className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <UserX className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* System Health Monitor */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Server className="h-5 w-5 mr-2" />
                System Health Monitor
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-green-600">99.9%</div>
                  <div className="text-sm text-gray-600">Uptime</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">2.1s</div>
                  <div className="text-sm text-gray-600">Avg Response</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">94%</div>
                  <div className="text-sm text-gray-600">CPU Usage</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">7.2GB</div>
                  <div className="text-sm text-gray-600">Memory Usage</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default AdminPanel;
