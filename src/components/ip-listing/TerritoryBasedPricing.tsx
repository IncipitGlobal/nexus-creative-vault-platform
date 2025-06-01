
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Globe, DollarSign, TrendingUp, Calculator, MapPin } from 'lucide-react';

interface TerritoryBasedPricingProps {
  data: any;
  onChange: (data: any) => void;
}

export const TerritoryBasedPricing: React.FC<TerritoryBasedPricingProps> = ({
  data,
  onChange
}) => {
  const [selectedRegion, setSelectedRegion] = useState('');
  const [baseCurrency, setBaseCurrency] = useState('USD');

  const regions = [
    { name: 'North America', countries: ['United States', 'Canada', 'Mexico'], currency: 'USD', vatRate: 0, marketMultiplier: 1.0 },
    { name: 'Europe', countries: ['Germany', 'France', 'United Kingdom', 'Italy', 'Spain', 'Netherlands'], currency: 'EUR', vatRate: 20, marketMultiplier: 0.9 },
    { name: 'Asia-Pacific', countries: ['Japan', 'South Korea', 'Australia', 'Singapore', 'New Zealand'], currency: 'USD', vatRate: 10, marketMultiplier: 1.1 },
    { name: 'Latin America', countries: ['Brazil', 'Argentina', 'Chile', 'Colombia'], currency: 'USD', vatRate: 15, marketMultiplier: 0.7 },
    { name: 'Middle East & Africa', countries: ['UAE', 'Saudi Arabia', 'South Africa', 'Egypt'], currency: 'USD', vatRate: 5, marketMultiplier: 0.8 }
  ];

  const currencies = [
    { code: 'USD', symbol: '$', rate: 1.0 },
    { code: 'EUR', symbol: '€', rate: 0.85 },
    { code: 'GBP', symbol: '£', rate: 0.75 },
    { code: 'JPY', symbol: '¥', rate: 110.0 },
    { code: 'CAD', symbol: 'C$', rate: 1.25 }
  ];

  const calculateRegionalPrice = (basePrice: number, region: any) => {
    const marketAdjustedPrice = basePrice * region.marketMultiplier;
    const currency = currencies.find(c => c.code === region.currency) || currencies[0];
    const convertedPrice = marketAdjustedPrice * currency.rate;
    const taxAmount = convertedPrice * (region.vatRate / 100);
    return {
      basePrice: convertedPrice,
      taxAmount,
      totalPrice: convertedPrice + taxAmount,
      currency: currency.symbol
    };
  };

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
            Configure region-specific pricing with automatic currency conversion, VAT rates, and market adjustments.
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

      {/* Regional Price Calculator */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-purple-600" />
            Regional Price Calculator
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {regions.map((region) => {
              const pricing = calculateRegionalPrice(data.standardPrice || 100, region);
              return (
                <Card key={region.name} className="border border-gray-200">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        {region.name}
                      </h4>
                      <Badge variant="outline">{region.currency}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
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
                          Auto-adjusted
                        </Badge>
                      </div>
                    </div>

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

          {/* Revenue Calculator */}
          <Card className="bg-gradient-to-r from-blue-50 to-green-50">
            <CardContent className="p-6">
              <h4 className="font-semibold mb-4 flex items-center gap-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                Revenue Calculator
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {data.primaryRoyalty || 85}%
                  </div>
                  <div className="text-sm text-gray-600">Your Share (Primary)</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-600">
                    {data.platformFee || 5}%
                  </div>
                  <div className="text-sm text-gray-600">Platform Fee</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {100 - (data.primaryRoyalty || 85) - (data.platformFee || 5)}%
                  </div>
                  <div className="text-sm text-gray-600">Marketplace Share</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Settings per Region */}
          <div>
            <Label className="text-base font-medium mb-4 block">
              Region-Aware Payment Settings
            </Label>
            <div className="space-y-3">
              {regions.map((region) => (
                <Card key={region.name} className="border border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h5 className="font-semibold">{region.name}</h5>
                        <p className="text-sm text-gray-600">
                          VAT: {region.vatRate}% • Currency: {region.currency}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-600">Estimated Monthly Payout</div>
                        <div className="font-semibold text-green-600">
                          {currencies.find(c => c.code === region.currency)?.symbol || '$'}
                          {((data.standardPrice || 100) * region.marketMultiplier * 0.1).toFixed(2)}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
