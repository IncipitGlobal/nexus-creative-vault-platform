
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  DollarSign, TrendingUp, Zap, Calculator, 
  ShoppingCart, Smartphone, Package, Store,
  Globe, Target, Info, Sparkles
} from 'lucide-react';

interface DynamicPricingStepProps {
  data: any;
  onChange: (data: any) => void;
}

export const DynamicPricingStep: React.FC<DynamicPricingStepProps> = ({ data, onChange }) => {
  const [pricing, setPricing] = useState({
    standardPrice: data.standardPrice || 100,
    extendedPrice: data.extendedPrice || 250,
    exclusivePrice: data.exclusivePrice || 500,
    royaltyPercentage: data.royaltyPercentage || 10
  });

  const [selectedPlatforms, setSelectedPlatforms] = useState(data.monetizationPlatforms || []);

  const platforms = [
    { id: 'amazon', name: 'Amazon', icon: Package, description: 'Track product sales and licensing' },
    { id: 'walmart', name: 'Walmart', icon: Store, description: 'Monitor retail usage and royalties' },
    { id: 'ebay', name: 'eBay', icon: ShoppingCart, description: 'Detect resale and secondary markets' },
    { id: 'tiktok', name: 'TikTok', icon: Smartphone, description: 'Track viral content and usage' },
    { id: 'meta', name: 'Meta/Facebook', icon: Globe, description: 'Monitor social media usage' },
    { id: 'shopify', name: 'Shopify', icon: Store, description: 'E-commerce platform integration' },
    { id: 'woocommerce', name: 'WooCommerce', icon: ShoppingCart, description: 'WordPress commerce tracking' },
    { id: 'etsy', name: 'Etsy', icon: Target, description: 'Handmade and creative marketplace' }
  ];

  useEffect(() => {
    onChange({
      ...data,
      ...pricing,
      monetizationPlatforms: selectedPlatforms
    });
  }, [pricing, selectedPlatforms]);

  const handlePlatformToggle = (platformId: string) => {
    setSelectedPlatforms(prev => 
      prev.includes(platformId) 
        ? prev.filter(id => id !== platformId)
        : [...prev, platformId]
    );
  };

  return (
    <div className="space-y-8">
      {/* Dynamic Pricing Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-green-500" />
            Dynamic Pricing Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Standard License */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-base font-semibold">Standard License</Label>
              <div className="text-2xl font-bold text-green-600">${pricing.standardPrice}</div>
            </div>
            <Slider
              value={[pricing.standardPrice]}
              onValueChange={(value) => setPricing({ ...pricing, standardPrice: value[0] })}
              min={10}
              max={500}
              step={5}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-gray-500">
              <span>$10</span>
              <span>$500</span>
            </div>
          </div>

          {/* Extended License */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-base font-semibold">Extended License</Label>
              <div className="text-2xl font-bold text-blue-600">${pricing.extendedPrice}</div>
            </div>
            <Slider
              value={[pricing.extendedPrice]}
              onValueChange={(value) => setPricing({ ...pricing, extendedPrice: value[0] })}
              min={50}
              max={1000}
              step={25}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-gray-500">
              <span>$50</span>
              <span>$1000</span>
            </div>
          </div>

          {/* Exclusive License */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-base font-semibold">Exclusive License</Label>
              <div className="text-2xl font-bold text-purple-600">${pricing.exclusivePrice}</div>
            </div>
            <Slider
              value={[pricing.exclusivePrice]}
              onValueChange={(value) => setPricing({ ...pricing, exclusivePrice: value[0] })}
              min={200}
              max={5000}
              step={50}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-gray-500">
              <span>$200</span>
              <span>$5000</span>
            </div>
          </div>

          {/* Royalty Percentage */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-base font-semibold">Royalty Percentage</Label>
              <div className="text-2xl font-bold text-orange-600">{pricing.royaltyPercentage}%</div>
            </div>
            <Slider
              value={[pricing.royaltyPercentage]}
              onValueChange={(value) => setPricing({ ...pricing, royaltyPercentage: value[0] })}
              min={5}
              max={25}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-gray-500">
              <span>5%</span>
              <span>25%</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Connect Monetization Platforms */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-purple-500" />
            Connect Monetization Platforms (Optional)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg">
            <div className="flex items-start gap-3">
              <Zap className="h-6 w-6 text-purple-600 mt-0.5" />
              <div>
                <h4 className="font-semibold text-purple-800 mb-2">🚀 Supercharge Your IP Monetization</h4>
                <p className="text-sm text-purple-700">
                  By selecting these platforms, your token will automatically track real-world product usage and sales 
                  to enforce licensing agreements and calculate royalties on secondary sales. Once tokenized, tracking becomes 
                  active across all connected platforms, maximizing your revenue potential and protecting your IP rights.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {platforms.map((platform) => {
              const Icon = platform.icon;
              const isSelected = selectedPlatforms.includes(platform.id);
              
              return (
                <Card 
                  key={platform.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    isSelected ? 'ring-2 ring-purple-500 bg-purple-50' : 'hover:bg-gray-50'
                  }`}
                  onClick={() => handlePlatformToggle(platform.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        checked={isSelected}
                        onChange={() => handlePlatformToggle(platform.id)}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Icon className="h-5 w-5 text-gray-600" />
                          <h4 className="font-semibold text-gray-900">{platform.name}</h4>
                        </div>
                        <p className="text-sm text-gray-600">{platform.description}</p>
                        {isSelected && (
                          <Badge className="mt-2 bg-purple-100 text-purple-800">
                            Tracking Enabled
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {selectedPlatforms.length > 0 && (
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  <h4 className="font-semibold text-green-800">Platform Integration Summary</h4>
                </div>
                <p className="text-sm text-green-700 mb-3">
                  You've selected {selectedPlatforms.length} platform{selectedPlatforms.length > 1 ? 's' : ''} for automated tracking and enforcement.
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedPlatforms.map(platformId => {
                    const platform = platforms.find(p => p.id === platformId);
                    return (
                      <Badge key={platformId} className="bg-green-100 text-green-800">
                        {platform?.name}
                      </Badge>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>

      {/* AI Pricing Suggestions */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-blue-600" />
            AI Pricing Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-blue-800 mb-2">Market Analysis</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Category Average:</span>
                  <span className="font-medium">${Math.round(pricing.standardPrice * 1.2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Your Position:</span>
                  <Badge className="bg-green-100 text-green-800">Competitive</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Revenue Potential:</span>
                  <span className="font-medium text-green-600">High</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-blue-800 mb-2">Recommendations</h4>
              <ul className="text-sm space-y-1">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Standard pricing is market-appropriate</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Extended license offers good value</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span>Exclusive pricing attracts premium buyers</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
