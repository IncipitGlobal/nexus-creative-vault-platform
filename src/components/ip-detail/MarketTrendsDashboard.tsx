
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  Globe, 
  Users,
  DollarSign,
  Target,
  RefreshCw
} from 'lucide-react';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface MarketTrend {
  timestamp: string;
  price: number;
  demand: number;
  competition: number;
  volume: number;
}

interface MarketInsight {
  category: string;
  trend: number;
  volume: number;
  avgPrice: number;
  topCountries: string[];
}

const MarketTrendsDashboard: React.FC = () => {
  const [trendData, setTrendData] = useState<MarketTrend[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Generate mock market data - will be replaced with real API calls
  const generateMarketData = () => {
    const data: MarketTrend[] = [];
    const now = new Date();
    
    for (let i = 29; i >= 0; i--) {
      const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      data.push({
        timestamp: date.toISOString().split('T')[0],
        price: 1000 + Math.random() * 500 + Math.sin(i * 0.1) * 200,
        demand: 0.7 + Math.random() * 0.6,
        competition: 0.5 + Math.random() * 0.5,
        volume: Math.floor(50 + Math.random() * 100)
      });
    }
    
    return data;
  };

  const marketInsights: MarketInsight[] = [
    {
      category: 'Digital Art',
      trend: 15.2,
      volume: 1250,
      avgPrice: 850,
      topCountries: ['US', 'UK', 'CA', 'AU']
    },
    {
      category: 'Gaming Assets',
      trend: 8.7,
      volume: 890,
      avgPrice: 1200,
      topCountries: ['US', 'JP', 'KR', 'DE']
    },
    {
      category: 'Marketing Content',
      trend: -2.1,
      volume: 650,
      avgPrice: 420,
      topCountries: ['US', 'UK', 'FR', 'ES']
    }
  ];

  useEffect(() => {
    setTrendData(generateMarketData());
    
    // Simulate real-time updates
    const interval = setInterval(() => {
      setTrendData(prev => {
        const newData = [...prev];
        // Update the last few data points
        for (let i = newData.length - 3; i < newData.length; i++) {
          if (newData[i]) {
            newData[i] = {
              ...newData[i],
              price: newData[i].price + (Math.random() - 0.5) * 50,
              demand: Math.max(0.1, Math.min(1.0, newData[i].demand + (Math.random() - 0.5) * 0.1)),
              competition: Math.max(0.1, Math.min(1.0, newData[i].competition + (Math.random() - 0.5) * 0.1))
            };
          }
        }
        return newData;
      });
      setLastUpdate(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API call delay
    setTimeout(() => {
      setTrendData(generateMarketData());
      setLastUpdate(new Date());
      setIsRefreshing(false);
    }, 1000);
  };

  const latestData = trendData[trendData.length - 1];
  const previousData = trendData[trendData.length - 2];
  const priceChange = latestData && previousData ? 
    ((latestData.price - previousData.price) / previousData.price) * 100 : 0;

  const chartConfig = {
    price: {
      label: "Price",
      color: "hsl(var(--chart-1))",
    },
    demand: {
      label: "Demand",
      color: "hsl(var(--chart-2))",
    }
  };

  return (
    <div className="space-y-6">
      {/* Market Overview */}
      <Card className="animate-fade-in">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center">
            <Activity className="h-5 w-5 mr-2" />
            Market Overview
          </CardTitle>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleRefresh}
            disabled={isRefreshing}
          >
            <RefreshCw className={`h-4 w-4 mr-1 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">
                ${latestData?.price.toFixed(0) || '0'}
              </div>
              <div className="text-sm text-blue-700">Current Price</div>
              <div className="flex items-center justify-center mt-1">
                {priceChange >= 0 ? (
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                )}
                <span className={`text-sm ${priceChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {priceChange.toFixed(1)}%
                </span>
              </div>
            </div>

            <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {(latestData?.demand * 100).toFixed(0) || '0'}%
              </div>
              <div className="text-sm text-green-700">Demand Level</div>
              <Badge className="mt-1 bg-green-100 text-green-800">High</Badge>
            </div>

            <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                {latestData?.volume || '0'}
              </div>
              <div className="text-sm text-purple-700">Daily Volume</div>
              <div className="text-xs text-purple-600 mt-1">+12% vs yesterday</div>
            </div>

            <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">
                {(latestData?.competition * 100).toFixed(0) || '0'}%
              </div>
              <div className="text-sm text-orange-700">Competition</div>
              <Badge className="mt-1 bg-orange-100 text-orange-800">Moderate</Badge>
            </div>
          </div>

          <div className="text-xs text-gray-500 text-center">
            Last updated: {lastUpdate.toLocaleString()}
          </div>
        </CardContent>
      </Card>

      {/* Price Trend Chart */}
      <Card className="animate-fade-in">
        <CardHeader>
          <CardTitle>30-Day Price Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <XAxis 
                  dataKey="timestamp" 
                  tickFormatter={(value) => new Date(value).getMonth() + 1 + '/' + new Date(value).getDate()}
                />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area 
                  type="monotone" 
                  dataKey="price" 
                  stroke="var(--color-price)" 
                  fill="var(--color-price)" 
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Category Insights */}
      <Card className="animate-fade-in">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Target className="h-5 w-5 mr-2" />
            Category Market Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {marketInsights.map((insight, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex-1">
                  <div className="font-medium text-gray-900">{insight.category}</div>
                  <div className="text-sm text-gray-600">
                    Avg. Price: ${insight.avgPrice} • Volume: {insight.volume}
                  </div>
                  <div className="flex items-center mt-1 space-x-2">
                    <Globe className="h-3 w-3 text-gray-400" />
                    <span className="text-xs text-gray-500">
                      Top: {insight.topCountries.join(', ')}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`flex items-center ${insight.trend >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {insight.trend >= 0 ? (
                      <TrendingUp className="h-4 w-4 mr-1" />
                    ) : (
                      <TrendingDown className="h-4 w-4 mr-1" />
                    )}
                    <span className="font-medium">{insight.trend.toFixed(1)}%</span>
                  </div>
                  <div className="text-xs text-gray-500">30d trend</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MarketTrendsDashboard;
