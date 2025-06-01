
import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Sparkles, Shield, Globe, MapPin, CreditCard, Download, FileText, Brain,
  Plus, Trash2, Settings, CheckCircle, AlertTriangle, DollarSign, Search,
  QrCode, Hash, Calendar, User, Building, Zap
} from 'lucide-react';
import { DigitalCertificatePreview } from '../DigitalCertificatePreview';

interface EnhancedTokenizationStepProps {
  data: any;
  onChange: (data: any) => void;
}

export const EnhancedTokenizationStep: React.FC<EnhancedTokenizationStepProps> = ({ data, onChange }) => {
  const [showRuleAnalysis, setShowRuleAnalysis] = useState(false);
  const [detectedRules, setDetectedRules] = useState(data.detectedRules || []);
  const [customRules, setCustomRules] = useState(data.customRules || []);
  const [territorySearch, setTerritorySearch] = useState('');
  const [customConditions, setCustomConditions] = useState(data.customConditions || []);

  const regions = [
    'North America', 'Europe', 'Asia-Pacific', 'Latin America', 
    'Middle East & Africa', 'Eastern Europe', 'Southeast Asia', 'Oceania'
  ];

  const countries = [
    'United States', 'Canada', 'United Kingdom', 'Germany', 'France', 'Italy', 'Spain',
    'Netherlands', 'Sweden', 'Norway', 'Denmark', 'Japan', 'South Korea', 'China',
    'India', 'Australia', 'New Zealand', 'Brazil', 'Mexico', 'Argentina', 'Russia',
    'South Africa', 'Egypt', 'UAE', 'Saudi Arabia', 'Israel', 'Turkey', 'Poland'
  ];

  const generateTokenId = () => {
    const timestamp = Date.now();
    const creatorId = "AC001";
    return `IGL-NEXUS-2024-${creatorId}-${timestamp}`;
  };

  const analyzeDescriptionRules = () => {
    const mockRules = [
      {
        type: 'Restriction',
        rule: 'No adult content usage detected from description context',
        source: 'AI Description Analysis',
        confidence: 95,
        enforceable: true,
        category: 'Content Guidelines'
      },
      {
        type: 'Permission',
        rule: 'Gaming industry usage explicitly allowed',
        source: 'AI Description Analysis',
        confidence: 88,
        enforceable: true,
        category: 'Commercial Use'
      },
      {
        type: 'Territory',
        rule: 'Global licensing with EU commercial restrictions',
        source: 'AI Description Analysis',
        confidence: 82,
        enforceable: true,
        category: 'Geographic'
      }
    ];
    
    setDetectedRules(mockRules);
    setShowRuleAnalysis(true);
    onChange({
      ...data,
      detectedRules: mockRules,
      autoRuleCheckingEnabled: true
    });
  };

  const toggleRegion = (region: string) => {
    const currentRegions = data.territorySettings?.selectedRegions || [];
    const updatedRegions = currentRegions.includes(region)
      ? currentRegions.filter((r: string) => r !== region)
      : [...currentRegions, region];
    
    onChange({
      ...data,
      territorySettings: {
        ...data.territorySettings,
        selectedRegions: updatedRegions
      }
    });
  };

  const toggleCountry = (country: string) => {
    const currentCountries = data.territorySettings?.selectedCountries || [];
    const updatedCountries = currentCountries.includes(country)
      ? currentCountries.filter((c: string) => c !== country)
      : [...currentCountries, country];
    
    onChange({
      ...data,
      territorySettings: {
        ...data.territorySettings,
        selectedCountries: updatedCountries
      }
    });
  };

  const addCustomCondition = () => {
    const newCondition = {
      id: Date.now(),
      type: 'Restriction',
      condition: '',
      priority: customConditions.length + 1,
      territorySpecific: false
    };
    const updatedConditions = [...customConditions, newCondition];
    setCustomConditions(updatedConditions);
    onChange({ ...data, customConditions: updatedConditions });
  };

  const filteredCountries = countries.filter(country => 
    country.toLowerCase().includes(territorySearch.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* IGL Nexus Tokenization Header */}
      <Card className="border-2 border-dashed border-purple-200 bg-gradient-to-r from-purple-50 via-blue-50 to-indigo-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-500 rounded-full">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                IGL Nexus Enhanced Tokenization
              </h3>
              <p className="text-sm font-normal text-gray-600">
                Complete tokenization with AI rules, territory licensing, and digital certificate generation
              </p>
            </div>
            <Switch
              checked={data.enableTokenization}
              onCheckedChange={(enabled) => onChange({ 
                ...data, 
                enableTokenization: enabled,
                tokenId: enabled ? generateTokenId() : ''
              })}
              className="ml-auto"
            />
          </CardTitle>
        </CardHeader>
      </Card>

      {data.enableTokenization && (
        <>
          {/* AI-Powered Rule Enforcement System */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-purple-500" />
                AI-Powered Rule Enforcement & Analysis
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Description Analysis */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <h4 className="font-semibold">Intelligent Description Analysis</h4>
                  <Button 
                    onClick={analyzeDescriptionRules}
                    className="w-full bg-purple-600 hover:bg-purple-700"
                    disabled={!data.description}
                  >
                    <Brain className="h-4 w-4 mr-2" />
                    Analyze IP Description for Rules
                  </Button>
                  <p className="text-xs text-gray-500">
                    AI parses your description for licensing rules, restrictions, and permissions
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold">Auto Rule Enforcement</h4>
                  <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                    <span className="text-sm font-medium">Enable Smart Enforcement</span>
                    <Switch
                      checked={data.autoRuleCheckingEnabled}
                      onCheckedChange={(enabled) => onChange({ ...data, autoRuleCheckingEnabled: enabled })}
                    />
                  </div>
                  <p className="text-xs text-gray-500">
                    Automatically enforce rules through the IGL Nexus system
                  </p>
                </div>
              </div>

              {/* Detected Rules Display */}
              {showRuleAnalysis && detectedRules.length > 0 && (
                <Card className="bg-gray-50">
                  <CardContent className="p-4">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      AI-Detected Rules from Description
                    </h4>
                    <div className="space-y-3">
                      {detectedRules.map((rule: any, index: number) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-white rounded border">
                          <Badge variant="outline" className="border-purple-200 text-purple-800">
                            {rule.type}
                          </Badge>
                          <div className="flex-1">
                            <p className="text-sm text-gray-700">{rule.rule}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs text-gray-500">{rule.confidence}% confidence</span>
                              <Badge className="bg-green-100 text-green-800 text-xs">Enforceable</Badge>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>

          {/* Comprehensive Territory & Licensing System */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-green-500" />
                Territory Selection & Licensing Control
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Global License Toggle */}
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                <div>
                  <h4 className="font-semibold text-green-800">Global Worldwide License</h4>
                  <p className="text-sm text-green-600">
                    Allow unrestricted worldwide use (overrides territorial selections)
                  </p>
                </div>
                <Switch
                  checked={data.territorySettings?.globalLicense !== false}
                  onCheckedChange={(checked) => onChange({ 
                    ...data, 
                    territorySettings: { ...data.territorySettings, globalLicense: checked }
                  })}
                />
              </div>

              {data.territorySettings?.globalLicense === false && (
                <>
                  {/* Geographic Regions */}
                  <div>
                    <Label className="text-base font-medium mb-3 block">Geographic Regions</Label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {regions.map((region) => (
                        <div
                          key={region}
                          onClick={() => toggleRegion(region)}
                          className={`p-3 rounded-lg border cursor-pointer transition-all ${
                            data.territorySettings?.selectedRegions?.includes(region)
                              ? 'border-blue-500 bg-blue-50 text-blue-700'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${
                              data.territorySettings?.selectedRegions?.includes(region) ? 'bg-blue-500' : 'bg-gray-300'
                            }`} />
                            <span className="text-sm font-medium">{region}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Country Selection */}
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
                          <div key={country} className="flex items-center space-x-2 p-2 hover:bg-gray-50 rounded">
                            <Checkbox
                              checked={data.territorySettings?.selectedCountries?.includes(country)}
                              onCheckedChange={() => toggleCountry(country)}
                            />
                            <span className="text-sm">{country}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Custom Licensing Conditions */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <Label className="text-base font-medium">Custom Licensing Conditions</Label>
                  <Button onClick={addCustomCondition} variant="outline" size="sm">
                    <Plus className="h-3 w-3 mr-1" />
                    Add Condition
                  </Button>
                </div>
                
                {customConditions.length > 0 && (
                  <div className="space-y-3">
                    {customConditions.map((condition: any, index: number) => (
                      <Card key={condition.id} className="border border-gray-200">
                        <CardContent className="p-3">
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                            <Select value={condition.type}>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Restriction">Restriction</SelectItem>
                                <SelectItem value="Permission">Permission</SelectItem>
                                <SelectItem value="Requirement">Requirement</SelectItem>
                              </SelectContent>
                            </Select>
                            <div className="md:col-span-2">
                              <Textarea
                                value={condition.condition}
                                placeholder="Enter licensing condition..."
                                rows={1}
                              />
                            </div>
                            <div className="flex items-center gap-2">
                              <Input
                                type="number"
                                value={condition.priority}
                                placeholder="Priority"
                                className="w-20"
                              />
                              <Button variant="outline" size="sm" className="text-red-600">
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Payment Method Selection for Royalties */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-blue-500" />
                Payment Method for Royalties & Secondary Sales
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {['stripe', 'bank', 'paypal'].map((method) => (
                  <Card 
                    key={method}
                    className={`cursor-pointer transition-all ${
                      data.paymentMethod === method ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:shadow-md'
                    }`}
                    onClick={() => onChange({ ...data, paymentMethod: method })}
                  >
                    <CardContent className="p-4 text-center">
                      <div className="p-3 bg-blue-100 rounded-full w-fit mx-auto mb-2">
                        <CreditCard className="h-6 w-6 text-blue-600" />
                      </div>
                      <h4 className="font-semibold capitalize">{method}</h4>
                      <p className="text-sm text-gray-600">
                        {method === 'stripe' && 'Fast, secure payments'}
                        {method === 'bank' && 'Direct bank transfer'}
                        {method === 'paypal' && 'PayPal account'}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Royalty Percentage */}
              <div>
                <Label className="text-base font-medium">Creator Royalty Percentage</Label>
                <div className="mt-4 space-y-4">
                  <Slider
                    value={[data.royaltyPercentage || 10]}
                    onValueChange={(value) => onChange({ ...data, royaltyPercentage: value[0] })}
                    max={15}
                    min={1}
                    step={0.5}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>1%</span>
                    <span className="font-semibold text-lg text-blue-600">
                      {data.royaltyPercentage || 10}%
                    </span>
                    <span>15%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Digital Certificate of Ownership Preview */}
          <DigitalCertificatePreview data={data} />

          {/* Enhanced Token Metadata Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-gray-500" />
                Complete IGL Nexus Metadata & Certificate Record
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm max-h-96 overflow-auto">
                <div className="space-y-1">
                  <div>{"{"}</div>
                  <div className="ml-4">"nexusId": "{data.tokenId || generateTokenId()}",</div>
                  <div className="ml-4">"certificateId": "{data.certificateId || 'CERT-' + Date.now()}",</div>
                  <div className="ml-4">"title": "{data.title || 'Your IP Title'}",</div>
                  <div className="ml-4">"creator": "{data.creatorName}",</div>
                  <div className="ml-4">"paymentMethod": "{data.paymentMethod || 'stripe'}",</div>
                  <div className="ml-4">"royalty": {data.royaltyPercentage || 10},</div>
                  <div className="ml-4">"globalLicense": {data.territorySettings?.globalLicense !== false ? 'true' : 'false'},</div>
                  <div className="ml-4">"territories": {JSON.stringify(data.territorySettings?.selectedRegions || [])},</div>
                  <div className="ml-4">"ruleEnforcement": {data.autoRuleCheckingEnabled ? 'true' : 'false'},</div>
                  <div className="ml-4">"detectedRules": {JSON.stringify(detectedRules.length)},</div>
                  <div className="ml-4">"customConditions": {JSON.stringify(customConditions.length)},</div>
                  <div className="ml-4">"certificateGenerated": {data.certificateGenerated ? 'true' : 'false'},</div>
                  <div className="ml-4">"timestamp": "{new Date().toISOString()}",</div>
                  <div className="ml-4">"nexusNetwork": "IGL Global Registry",</div>
                  <div className="ml-4">"legalStatus": "Enforceable Digital Certificate"</div>
                  <div>{"}"}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
};
