
import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Globe, 
  MapPin, 
  Plus, 
  Trash2, 
  ShoppingCart, 
  Users, 
  Repeat, 
  Settings,
  AlertTriangle,
  CheckCircle,
  Info,
  Search
} from 'lucide-react';

interface AdvancedLicensingStepProps {
  data: any;
  onChange: (data: any) => void;
}

export const AdvancedLicensingStep: React.FC<AdvancedLicensingStepProps> = ({ data, onChange }) => {
  const [customConditions, setCustomConditions] = useState(data.customConditions || []);
  const [selectedRegions, setSelectedRegions] = useState(data.selectedRegions || []);
  const [selectedCountries, setSelectedCountries] = useState(data.selectedCountries || []);
  const [excludedTerritories, setExcludedTerritories] = useState(data.excludedTerritories || []);
  const [territorySearch, setTerritorySearch] = useState('');

  const regions = [
    'North America',
    'Europe',
    'Asia-Pacific',
    'Latin America',
    'Middle East & Africa',
    'Eastern Europe',
    'Southeast Asia',
    'Oceania'
  ];

  const countries = [
    'United States', 'Canada', 'United Kingdom', 'Germany', 'France', 'Italy', 'Spain',
    'Netherlands', 'Sweden', 'Norway', 'Denmark', 'Japan', 'South Korea', 'China',
    'India', 'Australia', 'New Zealand', 'Brazil', 'Mexico', 'Argentina', 'Russia',
    'South Africa', 'Egypt', 'UAE', 'Saudi Arabia', 'Israel', 'Turkey', 'Poland'
  ];

  const addCustomCondition = () => {
    const newCondition = {
      id: Date.now(),
      type: 'Restriction',
      condition: '',
      priority: customConditions.length + 1,
      territorySpecific: false,
      territories: []
    };
    const updatedConditions = [...customConditions, newCondition];
    setCustomConditions(updatedConditions);
    onChange({ ...data, customConditions: updatedConditions });
  };

  const updateCustomCondition = (id: number, field: string, value: any) => {
    const updatedConditions = customConditions.map((condition: any) => 
      condition.id === id ? { ...condition, [field]: value } : condition
    );
    setCustomConditions(updatedConditions);
    onChange({ ...data, customConditions: updatedConditions });
  };

  const removeCustomCondition = (id: number) => {
    const updatedConditions = customConditions.filter((condition: any) => condition.id !== id);
    setCustomConditions(updatedConditions);
    onChange({ ...data, customConditions: updatedConditions });
  };

  const toggleRegion = (region: string) => {
    const updatedRegions = selectedRegions.includes(region)
      ? selectedRegions.filter((r: string) => r !== region)
      : [...selectedRegions, region];
    setSelectedRegions(updatedRegions);
    onChange({ ...data, selectedRegions: updatedRegions });
  };

  const toggleCountry = (country: string) => {
    const updatedCountries = selectedCountries.includes(country)
      ? selectedCountries.filter((c: string) => c !== country)
      : [...selectedCountries, country];
    setSelectedCountries(updatedCountries);
    onChange({ ...data, selectedCountries: updatedCountries });
  };

  const toggleExcludedTerritory = (territory: string) => {
    const updatedExclusions = excludedTerritories.includes(territory)
      ? excludedTerritories.filter((t: string) => t !== territory)
      : [...excludedTerritories, territory];
    setExcludedTerritories(updatedExclusions);
    onChange({ ...data, excludedTerritories: updatedExclusions });
  };

  const filteredCountries = countries.filter(country => 
    country.toLowerCase().includes(territorySearch.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Custom Licensing Conditions Builder */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5 text-blue-500" />
            Custom Licensing Conditions Builder
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold">Advanced Licensing Rules</h4>
              <p className="text-sm text-gray-600">
                Create custom conditions for your IP licensing with unlimited rules and priority ordering
              </p>
            </div>
            <Button
              onClick={addCustomCondition}
              className="flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              Add Condition
            </Button>
          </div>

          {customConditions.length > 0 && (
            <div className="space-y-4">
              {customConditions.map((condition: any, index: number) => (
                <Card key={condition.id} className="border border-gray-200">
                  <CardContent className="p-4">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                      <div className="md:col-span-2">
                        <Label className="text-xs">Type</Label>
                        <Select
                          value={condition.type}
                          onValueChange={(value) => updateCustomCondition(condition.id, 'type', value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Restriction">Restriction</SelectItem>
                            <SelectItem value="Permission">Permission</SelectItem>
                            <SelectItem value="Requirement">Requirement</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="md:col-span-6">
                        <Label className="text-xs">Condition</Label>
                        <Textarea
                          value={condition.condition}
                          onChange={(e) => updateCustomCondition(condition.id, 'condition', e.target.value)}
                          placeholder="e.g., No usage in gambling or adult entertainment"
                          rows={2}
                        />
                      </div>
                      
                      <div className="md:col-span-1">
                        <Label className="text-xs">Priority</Label>
                        <Input
                          type="number"
                          value={condition.priority}
                          onChange={(e) => updateCustomCondition(condition.id, 'priority', Number(e.target.value))}
                          min="1"
                        />
                      </div>
                      
                      <div className="md:col-span-2">
                        <Label className="text-xs">Territory Specific</Label>
                        <div className="flex items-center space-x-2 mt-1">
                          <Checkbox
                            checked={condition.territorySpecific}
                            onCheckedChange={(checked) => updateCustomCondition(condition.id, 'territorySpecific', checked)}
                          />
                          <span className="text-sm">Territory-based</span>
                        </div>
                      </div>
                      
                      <div className="md:col-span-1 flex items-end">
                        <Button
                          onClick={() => removeCustomCondition(condition.id)}
                          variant="outline"
                          size="sm"
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {customConditions.length === 0 && (
            <Card className="border-dashed border-gray-300">
              <CardContent className="p-8 text-center">
                <Settings className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h4 className="font-semibold text-gray-600 mb-2">No Custom Conditions</h4>
                <p className="text-sm text-gray-500 mb-4">
                  Add custom licensing conditions to create specific rules for your IP usage
                </p>
                <Button onClick={addCustomCondition} variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Add First Condition
                </Button>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>

      {/* Territory Selection System */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-green-500" />
            Territory Selection & Licensing
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Global License Toggle */}
          <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
            <div>
              <h4 className="font-semibold text-green-800">Global License</h4>
              <p className="text-sm text-green-600">
                Allow worldwide unrestricted use (overrides all territorial selections)
              </p>
            </div>
            <Switch
              checked={data.globalLicense !== false}
              onCheckedChange={(checked) => onChange({ ...data, globalLicense: checked })}
            />
          </div>

          {data.globalLicense === false && (
            <>
              {/* Geographic Zones */}
              <div>
                <Label className="text-base font-medium mb-3 block">Geographic Zones</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {regions.map((region) => (
                    <div
                      key={region}
                      onClick={() => toggleRegion(region)}
                      className={`p-3 rounded-lg border cursor-pointer transition-all ${
                        selectedRegions.includes(region)
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${
                          selectedRegions.includes(region) ? 'bg-blue-500' : 'bg-gray-300'
                        }`} />
                        <span className="text-sm font-medium">{region}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Individual Countries */}
              <div>
                <Label className="text-base font-medium mb-3 block">Individual Countries</Label>
                <div className="relative mb-3">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    value={territorySearch}
                    onChange={(e) => setTerritorySearch(e.target.value)}
                    placeholder="Search countries..."
                    className="pl-10"
                  />
                </div>
                <div className="max-h-40 overflow-y-auto border rounded-lg p-3">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {filteredCountries.map((country) => (
                      <div
                        key={country}
                        className="flex items-center space-x-2 p-2 hover:bg-gray-50 rounded"
                      >
                        <Checkbox
                          checked={selectedCountries.includes(country)}
                          onCheckedChange={() => toggleCountry(country)}
                        />
                        <span className="text-sm">{country}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Territory Exclusions */}
              <div>
                <Label className="text-base font-medium mb-3 block">Territory Exclusions</Label>
                <p className="text-sm text-gray-600 mb-3">
                  Select countries/regions to specifically exclude from licensing
                </p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {countries.slice(0, 12).map((country) => (
                    <div
                      key={country}
                      className="flex items-center space-x-2 p-2 hover:bg-gray-50 rounded"
                    >
                      <Checkbox
                        checked={excludedTerritories.includes(country)}
                        onCheckedChange={() => toggleExcludedTerritory(country)}
                      />
                      <span className="text-sm">{country}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Standard Usage Rights with Territory Integration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-purple-500" />
            Standard Usage Rights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Commercial Use */}
            <Card className={`cursor-pointer transition-all ${data.commercialUse ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:shadow-md'}`}>
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-green-100 rounded-full">
                    <ShoppingCart className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Checkbox 
                        checked={data.commercialUse} 
                        onCheckedChange={(checked) => onChange({ ...data, commercialUse: checked })}
                      />
                      <Label className="font-medium">Commercial Use</Label>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      Allow buyers to use your IP for commercial purposes and profit-making activities.
                    </p>
                    {data.commercialUse && (
                      <>
                        <Badge className="mb-2 bg-green-100 text-green-800">Territory-Aware</Badge>
                        <div className="text-xs text-gray-500">
                          {data.globalLicense !== false 
                            ? "Applies globally" 
                            : `Applies to: ${selectedRegions.length + selectedCountries.length} territories`
                          }
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Personal Use */}
            <Card className={`cursor-pointer transition-all ${data.personalUse ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:shadow-md'}`}>
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-100 rounded-full">
                    <Users className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Checkbox 
                        checked={data.personalUse} 
                        onCheckedChange={(checked) => onChange({ ...data, personalUse: checked })}
                      />
                      <Label className="font-medium">Personal Use</Label>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      Allow buyers to use your IP for personal projects and non-commercial purposes.
                    </p>
                    {data.personalUse && (
                      <>
                        <Badge className="mb-2 bg-blue-100 text-blue-800">Territory-Aware</Badge>
                        <div className="text-xs text-gray-500">
                          {data.globalLicense !== false 
                            ? "Applies globally" 
                            : `Applies to: ${selectedRegions.length + selectedCountries.length} territories`
                          }
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Resale Rights */}
            <Card className={`cursor-pointer transition-all ${data.resaleRights ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:shadow-md'}`}>
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-orange-100 rounded-full">
                    <Repeat className="h-4 w-4 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Checkbox 
                        checked={data.resaleRights} 
                        onCheckedChange={(checked) => onChange({ ...data, resaleRights: checked })}
                      />
                      <Label className="font-medium">Resale Rights</Label>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      Allow buyers to resell or redistribute your IP under specific conditions.
                    </p>
                    {data.resaleRights && (
                      <>
                        <Badge className="mb-2 bg-orange-100 text-orange-800">Territory-Restricted</Badge>
                        <div className="text-xs text-gray-500">
                          Subject to territorial restrictions and royalty requirements
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Modification Rights */}
            <Card className={`cursor-pointer transition-all ${data.modificationRights ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:shadow-md'}`}>
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-purple-100 rounded-full">
                    <Settings className="h-4 w-4 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Checkbox 
                        checked={data.modificationRights} 
                        onCheckedChange={(checked) => onChange({ ...data, modificationRights: checked })}
                      />
                      <Label className="font-medium">Modification Rights</Label>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      Allow buyers to modify, adapt, or create derivatives of your IP.
                    </p>
                    {data.modificationRights && (
                      <>
                        <Badge className="mb-2 bg-purple-100 text-purple-800">Attribution Required</Badge>
                        <div className="text-xs text-gray-500">
                          Attribution requirements vary by territory
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Territory Summary */}
          {data.globalLicense === false && (selectedRegions.length > 0 || selectedCountries.length > 0) && (
            <Card className="mt-6 bg-gray-50">
              <CardContent className="p-4">
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Territory Coverage Summary
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <h5 className="font-medium mb-2">Included Regions ({selectedRegions.length})</h5>
                    <div className="space-y-1">
                      {selectedRegions.map((region: string) => (
                        <Badge key={region} variant="outline" className="mr-1 mb-1">
                          {region}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h5 className="font-medium mb-2">Included Countries ({selectedCountries.length})</h5>
                    <div className="space-y-1">
                      {selectedCountries.slice(0, 5).map((country: string) => (
                        <Badge key={country} variant="outline" className="mr-1 mb-1">
                          {country}
                        </Badge>
                      ))}
                      {selectedCountries.length > 5 && (
                        <Badge variant="outline" className="mr-1 mb-1">
                          +{selectedCountries.length - 5} more
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                {excludedTerritories.length > 0 && (
                  <div className="mt-4 pt-4 border-t">
                    <h5 className="font-medium mb-2 text-red-700">Excluded Territories ({excludedTerritories.length})</h5>
                    <div className="space-y-1">
                      {excludedTerritories.map((territory: string) => (
                        <Badge key={territory} variant="outline" className="mr-1 mb-1 border-red-200 text-red-700">
                          {territory}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
