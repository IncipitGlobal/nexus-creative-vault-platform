
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Globe, MapPin } from 'lucide-react';

interface TerritoryBasedPricingProps {
  data: any;
  onChange: (data: any) => void;
}

export const TerritoryBasedPricing: React.FC<TerritoryBasedPricingProps> = ({ data, onChange }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Globe className="h-5 w-5 text-blue-500" />
          Territory-Based Pricing
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div>
            <h4 className="font-semibold text-blue-800">Regional Price Adjustments</h4>
            <p className="text-sm text-blue-600">
              Set different pricing for different territories with automatic currency conversion
            </p>
          </div>
          <Switch
            checked={data.territoryPricingEnabled}
            onCheckedChange={(enabled) => onChange({ ...data, territoryPricingEnabled: enabled })}
          />
        </div>

        {data.territoryPricingEnabled && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="bg-gray-50">
              <CardContent className="p-4">
                <h4 className="font-semibold mb-3">Regional Adjustments</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center">
                    <span>North America</span>
                    <Badge variant="outline">Base Price</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Europe</span>
                    <Badge variant="outline">+15% (VAT included)</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Asia-Pacific</span>
                    <Badge variant="outline">-10% (Market adjustment)</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Latin America</span>
                    <Badge variant="outline">-20% (Economic adjustment)</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-50">
              <CardContent className="p-4">
                <h4 className="font-semibold mb-3">Currency & Tax Options</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center">
                    <span>Auto Currency Conversion</span>
                    <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>VAT/Tax Inclusion</span>
                    <Badge className="bg-blue-100 text-blue-800">Region-specific</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Payment Methods</span>
                    <Badge className="bg-purple-100 text-purple-800">Territory-aware</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Territory-Based Pricing Adjustments */}
        {!data.territorySettings?.globalLicense && (
          <div className="space-y-4">
            <h4 className="font-semibold flex items-center gap-2">
              <MapPin className="h-4 w-4 text-orange-500" />
              Territory-Based Pricing Adjustments
            </h4>
            <p className="text-sm text-gray-600 mb-4">
              Set different pricing for different territories based on your licensing selections.
            </p>
            
            {/* Selected territories pricing */}
            {data.territorySettings?.selectedRegions?.map((region: string) => (
              <div key={region} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <span className="font-medium">{region}</span>
                  <p className="text-sm text-gray-600">Regional pricing adjustment</p>
                </div>
                <div className="flex items-center gap-2">
                  <Select defaultValue="1.0">
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0.8">0.8x</SelectItem>
                      <SelectItem value="1.0">1.0x</SelectItem>
                      <SelectItem value="1.2">1.2x</SelectItem>
                      <SelectItem value="1.5">1.5x</SelectItem>
                    </SelectContent>
                  </Select>
                  <span className="text-sm text-gray-500">multiplier</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
