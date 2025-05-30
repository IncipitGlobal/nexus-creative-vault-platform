
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Calculator, 
  TrendingUp, 
  Globe, 
  Clock, 
  DollarSign,
  Zap,
  Target,
  BarChart3
} from 'lucide-react';

interface PricingRule {
  ipType: string;
  basePrice: number;
  territoryMultiplier: { [key: string]: number };
  durationMultiplier: { [key: string]: number };
  demandMultiplier: number;
  marketTrend: number;
}

interface MarketData {
  trend: number;
  demand: number;
  competition: number;
  seasonality: number;
}

interface DynamicPricingCalculatorProps {
  ipType: string;
  basePrice: number;
  onPriceChange: (price: number) => void;
}

const DynamicPricingCalculator: React.FC<DynamicPricingCalculatorProps> = ({
  ipType,
  basePrice,
  onPriceChange
}) => {
  const [territory, setTerritory] = useState('global');
  const [duration, setDuration] = useState(12);
  const [exclusivity, setExclusivity] = useState('non-exclusive');
  const [calculatedPrice, setCalculatedPrice] = useState(basePrice);
  const [marketData, setMarketData] = useState<MarketData>({
    trend: 1.15,
    demand: 1.08,
    competition: 0.95,
    seasonality: 1.02
  });

  // Pricing rules - will be fetched from Supabase
  const pricingRules: PricingRule = {
    ipType,
    basePrice,
    territoryMultiplier: {
      'local': 0.7,
      'national': 1.0,
      'regional': 1.3,
      'global': 1.8
    },
    durationMultiplier: {
      '1': 0.3,
      '3': 0.6,
      '6': 0.8,
      '12': 1.0,
      '24': 1.7,
      '36': 2.2,
      'unlimited': 3.5
    },
    demandMultiplier: 1.1,
    marketTrend: 1.05
  };

  const exclusivityMultipliers = {
    'non-exclusive': 1.0,
    'exclusive': 2.5,
    'buyout': 4.0
  };

  // Dynamic price calculation algorithm
  const calculatePrice = () => {
    const territoryMult = pricingRules.territoryMultiplier[territory] || 1;
    const durationMult = pricingRules.durationMultiplier[duration.toString()] || 1;
    const exclusivityMult = exclusivityMultipliers[exclusivity as keyof typeof exclusivityMultipliers] || 1;
    
    // Market-based adjustments
    const marketAdjustment = marketData.trend * marketData.demand * marketData.seasonality / marketData.competition;
    
    const finalPrice = Math.round(
      basePrice * 
      territoryMult * 
      durationMult * 
      exclusivityMult * 
      marketAdjustment
    );

    setCalculatedPrice(finalPrice);
    onPriceChange(finalPrice);
  };

  useEffect(() => {
    calculatePrice();
  }, [territory, duration, exclusivity, marketData, basePrice]);

  // Simulate real-time market data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMarketData(prev => ({
        trend: prev.trend + (Math.random() - 0.5) * 0.02,
        demand: prev.demand + (Math.random() - 0.5) * 0.01,
        competition: prev.competition + (Math.random() - 0.5) * 0.01,
        seasonality: prev.seasonality + (Math.random() - 0.5) * 0.005
      }));
    }, 10000); // Update every 10 seconds

    return () => clearInterval(interval);
  }, []);

  const priceChange = ((calculatedPrice - basePrice) / basePrice) * 100;

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Calculator className="h-5 w-5 mr-2" />
          Dynamic Pricing Calculator
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Current Price Display */}
        <div className="text-center p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
          <div className="text-sm text-gray-600 mb-2">Calculated Price</div>
          <div className="text-4xl font-bold text-green-600 mb-2">
            ${calculatedPrice.toLocaleString()}
          </div>
          <div className="flex items-center justify-center space-x-2">
            <Badge className={priceChange >= 0 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
              {priceChange >= 0 ? "+" : ""}{priceChange.toFixed(1)}%
            </Badge>
            <span className="text-sm text-gray-500">vs base price</span>
          </div>
        </div>

        {/* Territory Selection */}
        <div>
          <label className="text-sm font-medium mb-2 block flex items-center">
            <Globe className="h-4 w-4 mr-1" />
            Territory Coverage
          </label>
          <Select value={territory} onValueChange={setTerritory}>
            <SelectTrigger>
              <SelectValue placeholder="Select territory" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="local">Local (×0.7)</SelectItem>
              <SelectItem value="national">National (×1.0)</SelectItem>
              <SelectItem value="regional">Regional (×1.3)</SelectItem>
              <SelectItem value="global">Global (×1.8)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Duration Slider */}
        <div>
          <label className="text-sm font-medium mb-2 block flex items-center">
            <Clock className="h-4 w-4 mr-1" />
            License Duration: {duration} months
          </label>
          <Slider
            value={[duration]}
            onValueChange={(value) => setDuration(value[0])}
            max={36}
            min={1}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>1 month</span>
            <span>36 months</span>
          </div>
        </div>

        {/* Exclusivity Selection */}
        <div>
          <label className="text-sm font-medium mb-2 block flex items-center">
            <Target className="h-4 w-4 mr-1" />
            Exclusivity Level
          </label>
          <Select value={exclusivity} onValueChange={setExclusivity}>
            <SelectTrigger>
              <SelectValue placeholder="Select exclusivity" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="non-exclusive">Non-Exclusive (×1.0)</SelectItem>
              <SelectItem value="exclusive">Exclusive (×2.5)</SelectItem>
              <SelectItem value="buyout">Complete Buyout (×4.0)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Market Indicators */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 bg-blue-50 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-sm text-blue-700">Market Trend</span>
              <TrendingUp className="h-4 w-4 text-blue-500" />
            </div>
            <div className="text-lg font-semibold text-blue-600">
              {(marketData.trend * 100 - 100).toFixed(1)}%
            </div>
          </div>
          <div className="p-3 bg-green-50 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-sm text-green-700">Demand Level</span>
              <BarChart3 className="h-4 w-4 text-green-500" />
            </div>
            <div className="text-lg font-semibold text-green-600">
              {(marketData.demand * 100 - 100).toFixed(1)}%
            </div>
          </div>
        </div>

        {/* Price Breakdown */}
        <div className="bg-gray-50 rounded-lg p-4 space-y-2">
          <div className="text-sm font-medium text-gray-700 mb-3">Price Breakdown</div>
          
          <div className="flex justify-between text-sm">
            <span>Base Price:</span>
            <span>${basePrice.toLocaleString()}</span>
          </div>
          
          <div className="flex justify-between text-sm">
            <span>Territory ({territory}):</span>
            <span>×{pricingRules.territoryMultiplier[territory]}</span>
          </div>
          
          <div className="flex justify-between text-sm">
            <span>Duration ({duration}m):</span>
            <span>×{pricingRules.durationMultiplier[duration.toString()] || 1}</span>
          </div>
          
          <div className="flex justify-between text-sm">
            <span>Exclusivity:</span>
            <span>×{exclusivityMultipliers[exclusivity as keyof typeof exclusivityMultipliers]}</span>
          </div>
          
          <div className="flex justify-between text-sm">
            <span>Market Adjustment:</span>
            <span>×{((marketData.trend * marketData.demand * marketData.seasonality) / marketData.competition).toFixed(2)}</span>
          </div>
          
          <div className="border-t pt-2 mt-2">
            <div className="flex justify-between font-semibold">
              <span>Final Price:</span>
              <span className="text-green-600">${calculatedPrice.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
          <Zap className="h-4 w-4 mr-2" />
          Apply This Pricing
        </Button>
      </CardContent>
    </Card>
  );
};

export default DynamicPricingCalculator;
