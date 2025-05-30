
import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import DynamicPricingCalculator from './DynamicPricingCalculator';
import MarketTrendsDashboard from './MarketTrendsDashboard';
import { 
  Calculator, 
  TrendingUp, 
  BarChart3, 
  Target
} from 'lucide-react';

interface PricingDashboardProps {
  ipData: {
    id: number;
    title: string;
    category: string;
    basePrice: number;
  };
}

const PricingDashboard: React.FC<PricingDashboardProps> = ({ ipData }) => {
  const [currentPrice, setCurrentPrice] = useState(ipData.basePrice);

  const handlePriceChange = (newPrice: number) => {
    setCurrentPrice(newPrice);
    console.log('Price updated:', newPrice);
    // Here you would typically update the price in your state management or database
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="calculator" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="calculator" className="flex items-center">
            <Calculator className="h-4 w-4 mr-1" />
            Price Calculator
          </TabsTrigger>
          <TabsTrigger value="trends" className="flex items-center">
            <TrendingUp className="h-4 w-4 mr-1" />
            Market Trends
          </TabsTrigger>
          <TabsTrigger value="insights" className="flex items-center">
            <Target className="h-4 w-4 mr-1" />
            AI Insights
          </TabsTrigger>
        </TabsList>

        <TabsContent value="calculator" className="space-y-6">
          <DynamicPricingCalculator
            ipType={ipData.category}
            basePrice={ipData.basePrice}
            onPriceChange={handlePriceChange}
          />
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <MarketTrendsDashboard />
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* AI Insights will be implemented here when OpenAI API is connected */}
            <div className="p-6 border-2 border-dashed border-gray-300 rounded-lg text-center">
              <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">AI Market Analysis</h3>
              <p className="text-gray-600 mb-4">
                Connect OpenAI API to get intelligent pricing recommendations based on market trends and user behavior.
              </p>
              <div className="text-sm text-gray-500">
                Coming soon with API integration
              </div>
            </div>

            <div className="p-6 border-2 border-dashed border-gray-300 rounded-lg text-center">
              <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Demand Prediction</h3>
              <p className="text-gray-600 mb-4">
                ML-powered demand forecasting will help optimize your pricing strategy for maximum revenue.
              </p>
              <div className="text-sm text-gray-500">
                Requires machine learning model training
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default PricingDashboard;
