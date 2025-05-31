
import React from 'react';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Globe, ShoppingCart, Users, Repeat } from 'lucide-react';

interface UsageRightsStepProps {
  data: any;
  onChange: (data: any) => void;
}

export const UsageRightsStep: React.FC<UsageRightsStepProps> = ({ data, onChange }) => {
  const toggleRight = (right: string) => {
    onChange({
      ...data,
      [right]: !data[right]
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Configure Usage Rights</h3>
        <p className="text-gray-600">
          Define how buyers can use your intellectual property. These settings affect pricing and licensing terms.
        </p>
      </div>

      {/* Usage Rights Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className={`cursor-pointer transition-all ${data.commercialUse ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:shadow-md'}`} onClick={() => toggleRight('commercialUse')}>
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-green-100 rounded-full">
                <ShoppingCart className="h-6 w-6 text-green-600" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Checkbox checked={data.commercialUse} onChange={() => toggleRight('commercialUse')} />
                  <Label className="font-medium">Commercial Use</Label>
                </div>
                <p className="text-sm text-gray-600">
                  Allow buyers to use your IP for commercial purposes, advertising, and profit-making activities.
                </p>
                {data.commercialUse && (
                  <Badge className="mt-2 bg-green-100 text-green-800">Enabled</Badge>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className={`cursor-pointer transition-all ${data.personalUse ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:shadow-md'}`} onClick={() => toggleRight('personalUse')}>
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-100 rounded-full">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Checkbox checked={data.personalUse} onChange={() => toggleRight('personalUse')} />
                  <Label className="font-medium">Personal Use</Label>
                </div>
                <p className="text-sm text-gray-600">
                  Allow buyers to use your IP for personal projects, portfolios, and non-commercial purposes.
                </p>
                {data.personalUse && (
                  <Badge className="mt-2 bg-blue-100 text-blue-800">Enabled</Badge>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className={`cursor-pointer transition-all ${data.worldwideLicensing ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:shadow-md'}`} onClick={() => toggleRight('worldwideLicensing')}>
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-purple-100 rounded-full">
                <Globe className="h-6 w-6 text-purple-600" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Checkbox checked={data.worldwideLicensing} onChange={() => toggleRight('worldwideLicensing')} />
                  <Label className="font-medium">Worldwide Licensing</Label>
                </div>
                <p className="text-sm text-gray-600">
                  Allow global distribution and use of your IP without geographical restrictions.
                </p>
                {data.worldwideLicensing && (
                  <Badge className="mt-2 bg-purple-100 text-purple-800">Enabled</Badge>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className={`cursor-pointer transition-all ${data.resaleRights ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:shadow-md'}`} onClick={() => toggleRight('resaleRights')}>
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-orange-100 rounded-full">
                <Repeat className="h-6 w-6 text-orange-600" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Checkbox checked={data.resaleRights} onChange={() => toggleRight('resaleRights')} />
                  <Label className="font-medium">Resale Rights</Label>
                </div>
                <p className="text-sm text-gray-600">
                  Allow buyers to resell or redistribute your IP under specific conditions.
                </p>
                {data.resaleRights && (
                  <Badge className="mt-2 bg-orange-100 text-orange-800">Enabled</Badge>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Rights Summary */}
      <Card className="bg-gray-50">
        <CardContent className="p-6">
          <h4 className="font-semibold mb-3">Rights Summary</h4>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span>Commercial Use</span>
              <Badge variant={data.commercialUse ? 'default' : 'secondary'}>
                {data.commercialUse ? 'Allowed' : 'Not Allowed'}
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span>Personal Use</span>
              <Badge variant={data.personalUse ? 'default' : 'secondary'}>
                {data.personalUse ? 'Allowed' : 'Not Allowed'}
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span>Worldwide Licensing</span>
              <Badge variant={data.worldwideLicensing ? 'default' : 'secondary'}>
                {data.worldwideLicensing ? 'Available' : 'Restricted'}
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span>Resale Rights</span>
              <Badge variant={data.resaleRights ? 'default' : 'secondary'}>
                {data.resaleRights ? 'Transferable' : 'Non-transferable'}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
