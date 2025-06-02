
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  DollarSign, TrendingUp, Globe, MapPin, Zap, Info, 
  Calculator, BarChart3, AlertTriangle, CheckCircle
} from 'lucide-react';

interface TerritoryBasedPricingProps {
  data: any;
  onChange: (data: any) => void;
}

export const TerritoryBasedPricing: React.FC<TerritoryBasedPricingProps> = ({ data, onChange }) => {
  const [pricingAdjustments, setPricingAdjustments] = useState(data.pricingAdjustments || {});
  const [totalRevenue, setTotalRevenue] = useState(0);

  const regionDefaults = {
    'North America': { adjustment: 15, reason: 'High purchasing power, strong IP protection' },
    'Europe': { adjustment: 10, reason: 'VAT regulations, strong legal framework' },
    'Asia-Pacific': { adjustment: -5, reason: 'Competitive market, price sensitivity' },
    'Latin America': { adjustment: -15, reason: 'Economic considerations, market development' },
    'Middle East & Africa': { adjustment: 0, reason: 'Emerging markets, varied regulations' },
    'Eastern Europe': { adjustment: -10, reason: 'Developing market, currency considerations' },
    'Southeast Asia': { adjustment: -8, reason: 'Growth market, competitive pricing' },
    'Oceania': { adjustment: 12, reason: 'Strong economy, premium market positioning' }
  };

  const selectedRegions = data.territorySettings?.selectedRegions || [];
  const selectedCountries = data.territorySettings?.selectedCountries || [];
  const basePrice = data.standardPrice || 100;

  useEffect(() => {
    // Auto-suggest pricing adjustments when territories change
    const newAdjustments = { ...pricingAdjustments };
    
    selectedRegions.forEach((region: string) => {
      if (!newAdjustments[region] && regionDefaults[region as keyof typeof regionDefaults]) {
        newAdjustments[region] = {
          adjustment: regionDefaults[region as keyof typeof regionDefaults].adjustment,
          isCustom: false,
          reason: regionDefaults[region as keyof typeof regionDefaults].reason
        };
      }
    });

    setPricingAdjustments(newAdjustments);
    onChange({ ...data, pricingAdjustments: newAdjustments });
  }, [selectedRegions]);

  useEffect(() => {
    // Calculate total estimated revenue
    let revenue = 0;
    selectedRegions.forEach((region: string) => {
      const adjustment = pricingAdjustments[region]?.adjustment || 0;
      const adjustedPrice = basePrice * (1 + adjustment / 100);
      revenue += adjustedPrice * 10; // Assume 10 sales per region for estimation
    });
    setTotalRevenue(revenue);
    onChange({ ...data, estimatedTerritoryRevenue: revenue });
  }, [pricingAdjustments, basePrice, selectedRegions]);

  const updateAdjustment = (region: string, newAdjustment: number) => {
    const updated = {
      ...pricingAdjustments,
      [region]: {
        ...pricingAdjustments[region],
        adjustment: newAdjustment,
        isCustom: true
      }
    };
    setPricingAdjustments(updated);
    onChange({ ...data, pricingAdjustments: updated });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <DollarSign className="h-5 w-5 text-green-500" />
          Territory-Based Pricing Engine
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* AI Pricing Alert */}
        <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="h-5 w-5 text-blue-600" />
            <h4 className="font-semibold text-blue-800">💡 AI Valuation Activated</h4>
          </div>
          <p className="text-sm text-blue-700">
            Adjustments calculated based on IP category, region's economic outlook, legal risks, and buyer demand.
          </p>
        </div>

        {/* Base Price Display */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-gray-50">
            <CardContent className="p-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">${basePrice}</div>
                <div className="text-sm text-gray-600">Base Price</div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-green-50">
            <CardContent className="p-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">${Math.round(totalRevenue)}</div>
                <div className="text-sm text-gray-600">Est. Total Revenue</div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-blue-50">
            <CardContent className="p-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{selectedRegions.length}</div>
                <div className="text-sm text-gray-600">Active Regions</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Regional Pricing Adjustments */}
        {selectedRegions.length > 0 && (
          <div className="space-y-4">
            <h4 className="font-semibold flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Regional Price Adjustments
            </h4>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {selectedRegions.map((region: string) => {
                const adjustment = pricingAdjustments[region]?.adjustment || 0;
                const isCustom = pricingAdjustments[region]?.isCustom || false;
                const reason = pricingAdjustments[region]?.reason || '';
                const adjustedPrice = Math.round(basePrice * (1 + adjustment / 100));
                
                return (
                  <Card key={region} className="border-l-4 border-l-blue-500">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-blue-600" />
                          <span className="font-medium">{region}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge 
                            className={`${
                              isCustom 
                                ? 'bg-purple-100 text-purple-800' 
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {isCustom ? 'Custom' : 'AI Suggested'}
                          </Badge>
                          {!isCustom && (
                            <div className="group relative">
                              <Info className="h-4 w-4 text-gray-400 cursor-help" />
                              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block bg-gray-900 text-white text-xs rounded px-2 py-1 whitespace-nowrap z-10">
                                {reason}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <Label className="text-sm">Adjustment: {adjustment > 0 ? '+' : ''}{adjustment}%</Label>
                          <span className="font-semibold text-lg">${adjustedPrice}</span>
                        </div>
                        
                        <Slider
                          value={[adjustment]}
                          onValueChange={(value) => updateAdjustment(region, value[0])}
                          min={-50}
                          max={100}
                          step={5}
                          className="w-full"
                        />
                        
                        <div className="flex justify-between text-xs text-gray-500">
                          <span>-50%</span>
                          <span>0%</span>
                          <span>+100%</span>
                        </div>

                        {/* Price Impact Indicator */}
                        <div className={`text-sm p-2 rounded ${
                          adjustment > 0 
                            ? 'bg-green-50 text-green-700 border border-green-200' 
                            : adjustment < 0
                            ? 'bg-red-50 text-red-700 border border-red-200'
                            : 'bg-gray-50 text-gray-700 border border-gray-200'
                        }`}>
                          {adjustment > 0 && `+$${adjustedPrice - basePrice} premium pricing`}
                          {adjustment < 0 && `$${basePrice - adjustedPrice} discount applied`}
                          {adjustment === 0 && 'No adjustment applied'}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* Rule Impact Calculator */}
        <Card className="bg-amber-50 border-amber-200">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Calculator className="h-5 w-5 text-amber-600 mt-0.5" />
              <div>
                <h4 className="font-semibold text-amber-800 mb-1">Rule Impact Calculator</h4>
                <p className="text-sm text-amber-700 mb-2">
                  This price reflects IP type × licensing rules × market impact.
                </p>
                <div className="group relative inline-block">
                  <Button variant="outline" size="sm" className="text-xs">
                    <Info className="h-3 w-3 mr-1" />
                    View Calculation Details
                  </Button>
                  <div className="absolute bottom-full left-0 mb-2 hidden group-hover:block bg-gray-900 text-white text-xs rounded p-3 whitespace-nowrap z-10 max-w-sm">
                    <div className="space-y-1">
                      <div>• AI-calculated tax regime burden</div>
                      <div>• IP enforcement strength analysis</div>
                      <div>• Creative market value assessment</div>
                      <div>• Buyer access and demand metrics</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Global Pricing Summary */}
        {data.territorySettings?.globalLicense && (
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Globe className="h-5 w-5 text-blue-600" />
                <h4 className="font-semibold text-blue-800">Global License Active</h4>
              </div>
              <p className="text-sm text-blue-700">
                Worldwide licensing enabled. Regional adjustments applied automatically based on market analysis.
              </p>
            </CardContent>
          </Card>
        )}

        {/* Revenue Projection */}
        {selectedRegions.length > 0 && (
          <Card className="bg-green-50 border-green-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                Revenue Projection Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-green-600">${Math.round(totalRevenue)}</div>
                  <div className="text-sm text-gray-600">Total Est. Revenue</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">${Math.round(totalRevenue * 0.1)}</div>
                  <div className="text-sm text-gray-600">Your Royalties (10%)</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-600">{selectedRegions.length}</div>
                  <div className="text-sm text-gray-600">Active Markets</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-orange-600">{selectedCountries.length}</div>
                  <div className="text-sm text-gray-600">Countries</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
};
