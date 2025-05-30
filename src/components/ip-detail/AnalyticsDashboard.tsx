
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  TrendingUp, 
  Eye, 
  Download, 
  DollarSign,
  Users,
  Globe,
  Calendar,
  BarChart3,
  PieChart,
  Activity,
  Target,
  Award,
  Clock,
  ArrowUp,
  ArrowDown
} from 'lucide-react';

interface AnalyticsData {
  performance: {
    views: { current: number; trend: number };
    downloads: { current: number; trend: number };
    revenue: { current: number; trend: number };
    engagement: { current: number; trend: number };
  };
  demographics: {
    topCountries: Array<{ country: string; percentage: number }>;
    ageGroups: Array<{ group: string; percentage: number }>;
    industries: Array<{ industry: string; percentage: number }>;
  };
  licensing: {
    standardLicense: number;
    extendedLicense: number;
    exclusiveLicense: number;
  };
  marketInsights: {
    marketPosition: number;
    competitorAnalysis: string;
    growthPotential: number;
    seasonalTrends: Array<{ month: string; value: number }>;
  };
}

interface AnalyticsDashboardProps {
  data: AnalyticsData;
  isVisible: boolean;
}

const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ data, isVisible }) => {
  const [selectedTab, setSelectedTab] = useState('overview');

  if (!isVisible) {
    return (
      <Card className="animate-fade-in">
        <CardContent className="p-12 text-center">
          <Activity className="h-16 w-16 mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Performance Analytics</h3>
          <p className="text-gray-600 mb-6">
            Get detailed insights into your IP performance, market trends, and revenue analytics
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
              <Eye className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-sm text-gray-600">Views Tracking</div>
            </div>
            <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
              <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <div className="text-sm text-gray-600">Revenue Analytics</div>
            </div>
            <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
              <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <div className="text-sm text-gray-600">User Demographics</div>
            </div>
            <div className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg">
              <TrendingUp className="h-8 w-8 text-orange-600 mx-auto mb-2" />
              <div className="text-sm text-gray-600">Market Insights</div>
            </div>
          </div>
          <Badge className="bg-blue-100 text-blue-800 text-sm">
            Premium Feature - Sign in to unlock
          </Badge>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="demographics">Demographics</TabsTrigger>
          <TabsTrigger value="licensing">Licensing</TabsTrigger>
          <TabsTrigger value="market">Market</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Performance Metrics */}
            <Card className="hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Eye className="h-8 w-8 text-blue-600" />
                  <Badge className={data.performance.views.trend > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                    {data.performance.views.trend > 0 ? <ArrowUp className="h-3 w-3 mr-1" /> : <ArrowDown className="h-3 w-3 mr-1" />}
                    {Math.abs(data.performance.views.trend)}%
                  </Badge>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">
                  {data.performance.views.current.toLocaleString()}
                </div>
                <div className="text-sm text-gray-600">Total Views</div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Download className="h-8 w-8 text-green-600" />
                  <Badge className={data.performance.downloads.trend > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                    {data.performance.downloads.trend > 0 ? <ArrowUp className="h-3 w-3 mr-1" /> : <ArrowDown className="h-3 w-3 mr-1" />}
                    {Math.abs(data.performance.downloads.trend)}%
                  </Badge>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">
                  {data.performance.downloads.current}
                </div>
                <div className="text-sm text-gray-600">Downloads</div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <DollarSign className="h-8 w-8 text-purple-600" />
                  <Badge className={data.performance.revenue.trend > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                    {data.performance.revenue.trend > 0 ? <ArrowUp className="h-3 w-3 mr-1" /> : <ArrowDown className="h-3 w-3 mr-1" />}
                    {Math.abs(data.performance.revenue.trend)}%
                  </Badge>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">
                  ${data.performance.revenue.current.toLocaleString()}
                </div>
                <div className="text-sm text-gray-600">Revenue</div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Activity className="h-8 w-8 text-orange-600" />
                  <Badge className={data.performance.engagement.trend > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                    {data.performance.engagement.trend > 0 ? <ArrowUp className="h-3 w-3 mr-1" /> : <ArrowDown className="h-3 w-3 mr-1" />}
                    {Math.abs(data.performance.engagement.trend)}%
                  </Badge>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">
                  {data.performance.engagement.current}%
                </div>
                <div className="text-sm text-gray-600">Engagement Rate</div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="demographics">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Globe className="h-5 w-5 mr-2" />
                  Top Countries
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {data.demographics.topCountries.map((country, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{country.country}</span>
                      <span className="font-medium">{country.percentage}%</span>
                    </div>
                    <Progress value={country.percentage} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  Age Groups
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {data.demographics.ageGroups.map((group, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{group.group}</span>
                      <span className="font-medium">{group.percentage}%</span>
                    </div>
                    <Progress value={group.percentage} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="h-5 w-5 mr-2" />
                  Industries
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {data.demographics.industries.map((industry, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{industry.industry}</span>
                      <span className="font-medium">{industry.percentage}%</span>
                    </div>
                    <Progress value={industry.percentage} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="licensing">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Award className="h-5 w-5 mr-2" />
                License Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    {data.licensing.standardLicense}%
                  </div>
                  <div className="text-sm text-gray-600">Standard License</div>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
                  <div className="text-3xl font-bold text-purple-600 mb-2">
                    {data.licensing.extendedLicense}%
                  </div>
                  <div className="text-sm text-gray-600">Extended License</div>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-gold-50 to-gold-100 rounded-lg">
                  <div className="text-3xl font-bold text-yellow-600 mb-2">
                    {data.licensing.exclusiveLicense}%
                  </div>
                  <div className="text-sm text-gray-600">Exclusive License</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="market">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2" />
                  Market Position
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-green-600 mb-2">
                    #{data.marketInsights.marketPosition}
                  </div>
                  <div className="text-sm text-gray-600">in category ranking</div>
                </div>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Growth Potential</span>
                      <span className="font-medium">{data.marketInsights.growthPotential}%</span>
                    </div>
                    <Progress value={data.marketInsights.growthPotential} className="h-3" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Competitor Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {data.marketInsights.competitorAnalysis}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AnalyticsDashboard;
