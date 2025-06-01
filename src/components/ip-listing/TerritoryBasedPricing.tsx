
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Globe, DollarSign, TrendingUp, Calculator, MapPin, Info, Zap, Edit } from 'lucide-react';

interface TerritoryBasedPricingProps {
  data: any;
  onChange: (data: any) => void;
}

export const TerritoryBasedPricing: React.FC<TerritoryBasedPricingProps> = ({
  data,
  onChange
}) => {
  const [baseCurrency, setBaseCurrency] = useState('USD');
  const [customAdjustments, setCustomAdjustments] = useState<{[key: string]: number}>({});

  const regions = [
    { name: 'North America', countries: ['United States', 'Canada', 'Mexico'], currency: 'USD', vatRate: 8, marketMultiplier: 1.0 },
    { name: 'Europe', countries: ['Germany', 'France', 'United Kingdom', 'Italy', 'Spain', 'Netherlands'], currency: 'EUR', vatRate: 20, marketMultiplier: 1.15 },
    { name: 'Asia-Pacific', countries: ['Japan', 'South Korea', 'Australia', 'Singapore', 'New Zealand'], currency: 'USD', vatRate: 10, marketMultiplier: 0.9 },
    { name: 'Latin America', countries: ['Brazil', 'Argentina', 'Chile', 'Colombia'], currency: 'USD', vatRate: 15, marketMultiplier: 0.75 },
    { name: 'Middle East & Africa', countries: ['UAE', 'Saudi Arabia', 'South Africa', 'Egypt'], currency: 'USD', vatRate: 5, marketMultiplier: 0.85 },
    { name: 'Eastern Europe', countries: ['Russia', 'Poland', 'Czech Republic', 'Hungary'], currency: 'EUR', vatRate: 18, marketMultiplier: 0.8 },
    { name: 'Southeast Asia', countries: ['Thailand', 'Vietnam', 'Philippines', 'Indonesia', 'Malaysia'], currency: 'USD', vatRate: 12, marketMultiplier: 0.7 },
    { name: 'Oceania', countries: ['Fiji', 'Papua New Guinea', 'Samoa'], currency: 'USD', vatRate: 15, marketMultiplier: 0.95 }
  ];

  const currencies = [
    { code: 'USD', symbol: '$', rate: 1.0 },
    { code: 'EUR', symbol: '€', rate: 0.85 },
    { code: 'GBP', symbol: '£', rate: 0.75 },
    { code: 'JPY', symbol: '¥', rate: 110.0 },
    { code: 'CAD', symbol: 'C$', rate: 1.25 },
    { code: 'AUD', symbol: 'A$', rate: 1.35 }
  ];

  const getSelectedRegions = () => {
    if (data.territorySettings?.globalLicense) {
      return regions;
    }
    
    const selectedCountries = data.territorySettings?.selectedCountries || [];
    return regions.filter(region => 
      region.countries.some(country => selectedCountries.includes(country))
    );
  };

  const calculateRegionalPrice = (basePrice: number, region: any, countryAdjustment: number = 0) => {
    const aiAdjustment = data.aiPricingSuggestions?.suggestions?.find((s: any) => 
      region.countries.includes(s.country)
    )?.suggestedAdjustment || 0;
    
    const finalAdjustment = customAdjustments[region.name] !== undefined 
      ? customAdjustments[region.name] 
      : aiAdjustment;
    
    const adjustedMultiplier = region.marketMultiplier * (1 + finalAdjustment / 100);
    const marketAdjustedPrice = basePrice * adjustedMultiplier;
    const currency = currencies.find(c => c.code === region.currency) || currencies[0];
    const convertedPrice = marketAdjustedPrice * currency.rate;
    const taxAmount = convertedPrice * (region.vatRate / 100);
    
    return {
      basePrice: convertedPrice,
      taxAmount,
      totalPrice: convertedPrice + taxAmount,
      currency: currency.symbol,
      adjustment: finalAdjustment,
      isCustom: customAdjustments[region.name] !== undefined,
      isAISuggested: aiAdjustment !== 0 && customAdjustments[region.name] === undefined
    };
  };

  const updateCustomAdjustment = (regionName: string, adjustment: number) => {
    setCustomAdjustments(prev => ({
      ...prev,
      [regionName]: adjustment
    }));
  };

  const selectedRegions = getSelectedRegions();

  // Live feedback effect
  useEffect(() => {
    if (selectedRegions.length > 0) {
      const totalEstimatedRevenue = selectedRegions.reduce((total, region) => {
        const pricing = calculateRegionalPrice(data.standardPrice || 100, region);
        return total + pricing.totalPrice;
      }, 0);

      onChange({
        ...data,
        territoryPricingEnabled: true,
        estimatedTerritoryRevenue: totalEstimatedRevenue
      });
    }
  }, [selectedRegions.length, customAdjustments, data.standardPrice]);

  return (
    <div className="space-y-6">
      {/* Territory-Based Pricing Header */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-green-600" />
            Territory-Based Pricing & Currency Management
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600">
            Dynamic pricing adjustments with real-time calculations based on your selected territories, economic conditions, and AI recommendations.
          </p>
        </CardContent>
      </Card>

      {/* Base Currency Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-blue-600" />
            Base Currency & Pricing
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Base Currency</Label>
              <Select value={baseCurrency} onValueChange={setBaseCurrency}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {currencies.map((currency) => (
                    <SelectItem key={currency.code} value={currency.code}>
                      {currency.symbol} {currency.code}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Base Standard Price</Label>
              <Input
                type="number"
                value={data.standardPrice || 0}
                onChange={(e) => onChange({ ...data, standardPrice: Number(e.target.value) })}
                placeholder="0.00"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Regional Price Calculator with Live Feedback */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-purple-600" />
            Regional Price Calculator
            {selectedRegions.length > 0 && (
              <Badge variant="outline" className="ml-2">
                {selectedRegions.length} region{selectedRegions.length !== 1 ? 's' : ''} active
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {selectedRegions.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Globe className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p>Select territories in the previous section to see pricing calculations</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {selectedRegions.map((region) => {
                const pricing = calculateRegionalPrice(data.standardPrice || 100, region);
                return (
                  <Card key={region.name} className="border border-gray-200">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          {region.name}
                        </h4>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{region.currency}</Badge>
                          {pricing.isAISuggested && (
                            <Badge variant="outline" className="bg-blue-50 text-blue-700">
                              <Zap className="h-3 w-3 mr-1" />
                              AI
                            </Badge>
                          )}
                          {pricing.isCustom && (
                            <Badge variant="outline" className="bg-purple-50 text-purple-700">
                              <Edit className="h-3 w-3 mr-1" />
                              Custom
                            </Badge>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Price Adjustment Slider */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label className="text-sm">Price Adjustment</Label>
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger>
                                <Info className="h-4 w-4 text-gray-400" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="max-w-xs text-xs">
                                  Based on regional VAT rates, economic conditions, and market demand
                                </p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>
                        <Slider
                          value={[pricing.adjustment]}
                          onValueChange={(value) => updateCustomAdjustment(region.name, value[0])}
                          max={50}
                          min={-50}
                          step={5}
                          className="w-full"
                        />
                        <div className="flex justify-between text-xs text-gray-500">
                          <span>-50%</span>
                          <span className={`font-semibold ${pricing.isCustom ? 'text-purple-600' : pricing.isAISuggested ? 'text-blue-600' : 'text-gray-600'}`}>
                            {pricing.adjustment >= 0 ? '+' : ''}{pricing.adjustment}%
                          </span>
                          <span>+50%</span>
                        </div>
                      </div>

                      {/* Pricing Breakdown */}
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className="text-gray-600">Base Price:</span>
                          <div className="font-semibold">
                            {pricing.currency}{pricing.basePrice.toFixed(2)}
                          </div>
                        </div>
                        <div>
                          <span className="text-gray-600">VAT ({region.vatRate}%):</span>
                          <div className="font-semibold">
                            {pricing.currency}{pricing.taxAmount.toFixed(2)}
                          </div>
                        </div>
                        <div className="col-span-2">
                          <span className="text-gray-600">Total Price:</span>
                          <div className="font-bold text-lg text-blue-600">
                            {pricing.currency}{pricing.totalPrice.toFixed(2)}
                          </div>
                        </div>
                      </div>
                      
                      <div className="pt-2 border-t">
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>Market Multiplier: {region.marketMultiplier}x</span>
                          <Badge variant="outline" className="text-xs">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            Live calculation
                          </Badge>
                        </div>
                      </div>

                      {/* Countries Included */}
                      <div className="space-y-2">
                        <Label className="text-xs">Countries included:</Label>
                        <div className="flex flex-wrap gap-1">
                          {region.countries.slice(0, 3).map((country) => (
                            <Badge key={country} variant="secondary" className="text-xs">
                              {country}
                            </Badge>
                          ))}
                          {region.countries.length > 3 && (
                            <Badge variant="secondary" className="text-xs">
                              +{region.countries.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Dynamic Royalty Distribution */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-green-600" />
            Dynamic Royalty Distribution & Payment Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Primary vs Secondary Royalty Split */}
          <div>
            <Label className="text-base font-medium mb-4 block">
              Primary vs Secondary Royalty Split
            </Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label>Primary Sales Royalty</Label>
                <Slider
                  value={[data.primaryRoyalty || 85]}
                  onValueChange={(value) => onChange({ ...data, primaryRoyalty: value[0], secondaryRoyalty: 100 - value[0] })}
                  max={95}
                  min={50}
                  step={5}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-gray-600">
                  <span>50%</span>
                  <span className="font-semibold text-lg text-blue-600">
                    {data.primaryRoyalty || 85}%
                  </span>
                  <span>95%</span>
                </div>
              </div>
              
              <div className="space-y-3">
                <Label>Secondary Sales Royalty</Label>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">
                    {data.secondaryRoyalty || 15}%
                  </div>
                  <p className="text-sm text-gray-600">
                    Automatic calculation from resales
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Revenue Summary with Territory Data */}
          <Card className="bg-gradient-to-r from-blue-50 to-green-50">
            <CardContent className="p-6">
              <h4 className="font-semibold mb-4 flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Territory Revenue Summary
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {data.primaryRoyalty || 85}%
                  </div>
                  <div className="text-sm text-gray-600">Your Share (Primary)</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">
                    {data.secondaryRoyalty || 15}%
                  </div>
                  <div className="text-sm text-gray-600">Secondary Sales</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {selectedRegions.length}
                  </div>
                  <div className="text-sm text-gray-600">Active Regions</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">
                    ${data.estimatedTerritoryRevenue?.toFixed(0) || '0'}
                  </div>
                  <div className="text-sm text-gray-600">Est. Revenue</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Settings per Region */}
          {selectedRegions.length > 0 && (
            <div>
              <Label className="text-base font-medium mb-4 block">
                Region-Aware Payment Settings
              </Label>
              <div className="space-y-3">
                {selectedRegions.map((region) => {
                  const pricing = calculateRegionalPrice(data.standardPrice || 100, region);
                  return (
                    <Card key={region.name} className="border border-gray-200">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h5 className="font-semibold">{region.name}</h5>
                            <p className="text-sm text-gray-600">
                              VAT: {region.vatRate}% • Currency: {region.currency} • Adjustment: {pricing.adjustment >= 0 ? '+' : ''}{pricing.adjustment}%
                            </p>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-gray-600">Estimated Monthly Payout</div>
                            <div className="font-semibold text-green-600">
                              {pricing.currency}
                              {(pricing.totalPrice * 0.1).toFixed(2)}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
