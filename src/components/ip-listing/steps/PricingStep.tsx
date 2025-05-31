
import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { DollarSign, Star, Crown, Plus, X } from 'lucide-react';

interface PricingStepProps {
  data: any;
  onChange: (data: any) => void;
}

export const PricingStep: React.FC<PricingStepProps> = ({ data, onChange }) => {
  const addFeature = (tier: 'standard' | 'extended' | 'exclusive', feature: string) => {
    if (!feature.trim()) return;
    
    const featuresKey = `${tier}Features`;
    const currentFeatures = data[featuresKey] || [];
    onChange({
      ...data,
      [featuresKey]: [...currentFeatures, feature]
    });
  };

  const removeFeature = (tier: 'standard' | 'extended' | 'exclusive', index: number) => {
    const featuresKey = `${tier}Features`;
    const currentFeatures = data[featuresKey] || [];
    onChange({
      ...data,
      [featuresKey]: currentFeatures.filter((_: string, i: number) => i !== index)
    });
  };

  const FeaturesList = ({ tier, features, onAdd, onRemove }: any) => {
    const [newFeature, setNewFeature] = React.useState('');

    const handleAdd = () => {
      onAdd(newFeature);
      setNewFeature('');
    };

    return (
      <div className="space-y-2">
        {features.map((feature: string, index: number) => (
          <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
            <span className="flex-1 text-sm">{feature}</span>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onRemove(index)}
              className="h-6 w-6 p-0"
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
        ))}
        <div className="flex gap-2">
          <Input
            value={newFeature}
            onChange={(e) => setNewFeature(e.target.value)}
            placeholder="Add feature..."
            className="text-sm"
            onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
          />
          <Button size="sm" onClick={handleAdd} disabled={!newFeature.trim()}>
            <Plus className="h-3 w-3" />
          </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">License Pricing Tiers</h3>
        <p className="text-gray-600">
          Set competitive prices for different usage levels. Higher tiers should offer more value and flexibility.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Standard License */}
        <Card className="relative">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-blue-600" />
              <CardTitle className="text-lg">Standard License</CardTitle>
            </div>
            <Badge variant="outline" className="w-fit">Most Popular</Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="standardPrice">Price (USD)</Label>
              <Input
                id="standardPrice"
                type="number"
                value={data.standardPrice}
                onChange={(e) => onChange({ ...data, standardPrice: Number(e.target.value) })}
                placeholder="0.00"
                className="mt-1"
              />
            </div>
            <div>
              <Label>Included Features</Label>
              <div className="mt-2">
                <FeaturesList
                  tier="standard"
                  features={data.standardFeatures || []}
                  onAdd={(feature: string) => addFeature('standard', feature)}
                  onRemove={(index: number) => removeFeature('standard', index)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Extended License */}
        <Card className="relative ring-2 ring-purple-500">
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
            <Badge className="bg-purple-600">Recommended</Badge>
          </div>
          <CardHeader className="pb-4">
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 text-purple-600" />
              <CardTitle className="text-lg">Extended License</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="extendedPrice">Price (USD)</Label>
              <Input
                id="extendedPrice"
                type="number"
                value={data.extendedPrice}
                onChange={(e) => onChange({ ...data, extendedPrice: Number(e.target.value) })}
                placeholder="0.00"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="extendedDiscount">Discount from Standard (%)</Label>
              <Input
                id="extendedDiscount"
                type="number"
                value={data.extendedDiscount}
                onChange={(e) => onChange({ ...data, extendedDiscount: Number(e.target.value) })}
                placeholder="0"
                className="mt-1"
              />
            </div>
            <div>
              <Label>Included Features</Label>
              <div className="mt-2">
                <FeaturesList
                  tier="extended"
                  features={data.extendedFeatures || []}
                  onAdd={(feature: string) => addFeature('extended', feature)}
                  onRemove={(index: number) => removeFeature('extended', index)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Exclusive License */}
        <Card className="relative">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-2">
              <Crown className="h-5 w-5 text-yellow-600" />
              <CardTitle className="text-lg">Exclusive License</CardTitle>
            </div>
            <Badge variant="outline" className="w-fit bg-yellow-50 text-yellow-800">Premium</Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="exclusivePrice">Price (USD)</Label>
              <Input
                id="exclusivePrice"
                type="number"
                value={data.exclusivePrice}
                onChange={(e) => onChange({ ...data, exclusivePrice: Number(e.target.value) })}
                placeholder="0.00"
                className="mt-1"
              />
            </div>
            <div>
              <Label>Exclusive Features</Label>
              <div className="mt-2">
                <FeaturesList
                  tier="exclusive"
                  features={data.exclusiveFeatures || []}
                  onAdd={(feature: string) => addFeature('exclusive', feature)}
                  onRemove={(index: number) => removeFeature('exclusive', index)}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Market Valuation */}
      <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
        <CardContent className="p-6">
          <h4 className="font-semibold mb-4 flex items-center gap-2">
            <Star className="h-5 w-5 text-indigo-600" />
            AI Market Valuation
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-900">${data.estimatedValue || '0'}</div>
              <div className="text-sm text-indigo-600">Estimated Value</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-900">{data.aiConfidence || '0'}%</div>
              <div className="text-sm text-indigo-600">AI Confidence</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1">
                <span className="text-2xl font-bold text-indigo-900">
                  {data.trendIndicator === 'up' ? '↗' : data.trendIndicator === 'down' ? '↘' : '→'}
                </span>
                <span className="text-sm text-indigo-600 capitalize">{data.trendIndicator || 'Stable'}</span>
              </div>
              <div className="text-sm text-indigo-600">Monthly Trend</div>
            </div>
          </div>
          <p className="text-sm text-indigo-700 mt-4 text-center">
            AI valuation is based on similar IP performance, market trends, and engagement metrics
          </p>
        </CardContent>
      </Card>

      {/* Pricing Recommendations */}
      <Card>
        <CardContent className="p-6">
          <h4 className="font-semibold mb-3">Pricing Recommendations</h4>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <p><strong>Standard License:</strong> Price competitively for volume sales. Consider market rates for similar IP.</p>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
              <p><strong>Extended License:</strong> Typically 3-5x standard price. Offers commercial use and broader rights.</p>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
              <p><strong>Exclusive License:</strong> 10-20x standard price. Buyer gets exclusive ownership rights.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
