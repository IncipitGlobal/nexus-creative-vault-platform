
import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { 
  Sparkles, Shield, Globe, MapPin, CreditCard, Upload, FileText, Brain,
  Plus, Trash2, Settings, CheckCircle, AlertTriangle, DollarSign, Search,
  QrCode, Hash, Calendar, User, Building, Zap, Lock, Info, X
} from 'lucide-react';
import { DigitalCertificatePreview } from '../DigitalCertificatePreview';
import { RulesSyntaxAssistant } from '../RulesSyntaxAssistant';
import { TerritorySelector } from '../TerritorySelector';
import { TerritoryBasedPricing } from '../TerritoryBasedPricing';
import { AIMarketValuation } from '../AIMarketValuation';

interface EnhancedTokenizationStepProps {
  data: any;
  onChange: (data: any) => void;
}

export const EnhancedTokenizationStep: React.FC<EnhancedTokenizationStepProps> = ({ data, onChange }) => {
  const [showRuleAnalysis, setShowRuleAnalysis] = useState(false);
  const [detectedRules, setDetectedRules] = useState(data.detectedRules || []);
  const [customRules, setCustomRules] = useState(data.customRules || []);
  const [selectedZones, setSelectedZones] = useState<string[]>(data.selectedZones || []);
  const [selectedCountries, setSelectedCountries] = useState<string[]>(data.selectedCountries || []);
  const [licensingTiers, setLicensingTiers] = useState(data.licensingTiers || [
    { id: 1, name: 'Personal Use', price: 50, description: 'For personal projects only' }
  ]);

  const geographicZones = [
    {
      name: 'North America',
      countries: ['United States', 'Canada', 'Mexico'],
      color: 'bg-blue-100 text-blue-800 border-blue-200'
    },
    {
      name: 'Europe',
      countries: ['Germany', 'France', 'United Kingdom', 'Italy', 'Spain', 'Netherlands', 'Sweden'],
      color: 'bg-green-100 text-green-800 border-green-200'
    },
    {
      name: 'Asia-Pacific',
      countries: ['Japan', 'South Korea', 'Australia', 'Singapore', 'New Zealand', 'Taiwan'],
      color: 'bg-purple-100 text-purple-800 border-purple-200'
    },
    {
      name: 'Latin America',
      countries: ['Brazil', 'Argentina', 'Chile', 'Colombia', 'Peru', 'Venezuela'],
      color: 'bg-orange-100 text-orange-800 border-orange-200'
    }
  ];

  const tierOptions = [
    'Personal Use',
    'Commercial Use',
    'Extended License',
    'Exclusive Rights',
    'Creative Commons'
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

  const toggleZone = (zoneName: string) => {
    const zone = geographicZones.find(z => z.name === zoneName);
    if (!zone) return;

    const isSelected = selectedZones.includes(zoneName);
    let updatedZones: string[];
    let updatedCountries: string[];

    if (isSelected) {
      // Remove zone and its countries
      updatedZones = selectedZones.filter(z => z !== zoneName);
      updatedCountries = selectedCountries.filter(c => !zone.countries.includes(c));
    } else {
      // Add zone and its countries
      updatedZones = [...selectedZones, zoneName];
      updatedCountries = [...new Set([...selectedCountries, ...zone.countries])];
    }

    setSelectedZones(updatedZones);
    setSelectedCountries(updatedCountries);
    onChange({
      ...data,
      selectedZones: updatedZones,
      selectedCountries: updatedCountries
    });
  };

  const removeCountry = (countryName: string) => {
    const updatedCountries = selectedCountries.filter(c => c !== countryName);
    
    // Check if removing this country affects any selected zones
    const updatedZones = selectedZones.filter(zoneName => {
      const zone = geographicZones.find(z => z.name === zoneName);
      return zone ? zone.countries.every(c => updatedCountries.includes(c)) : false;
    });

    setSelectedCountries(updatedCountries);
    setSelectedZones(updatedZones);
    onChange({
      ...data,
      selectedZones: updatedZones,
      selectedCountries: updatedCountries
    });
  };

  const addLicensingTier = () => {
    if (licensingTiers.length >= 4) return;
    
    const newTier = {
      id: Date.now(),
      name: '',
      price: 0,
      description: ''
    };
    const updatedTiers = [...licensingTiers, newTier];
    setLicensingTiers(updatedTiers);
    onChange({ ...data, licensingTiers: updatedTiers });
  };

  const updateLicensingTier = (id: number, field: string, value: any) => {
    const updatedTiers = licensingTiers.map((tier: any) => 
      tier.id === id ? { ...tier, [field]: value } : tier
    );
    setLicensingTiers(updatedTiers);
    onChange({ ...data, licensingTiers: updatedTiers });
  };

  const removeLicensingTier = (id: number) => {
    const updatedTiers = licensingTiers.filter((tier: any) => tier.id !== id);
    setLicensingTiers(updatedTiers);
    onChange({ ...data, licensingTiers: updatedTiers });
  };

  return (
    <div className="space-y-8">
      {/* Critical Instruction - Revised */}
      <Card className="border-2 border-blue-300 bg-gradient-to-r from-blue-50 to-indigo-50">
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <Info className="h-6 w-6 text-blue-600 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-blue-800 mb-2">
                Critical Instruction - Step 1
              </h3>
              <p className="text-blue-700">
                To tokenize an IP license, your IP certificate must first be registered with the IGL Nexus Global IP Registry. 
                This ensures authenticity and prevents unauthorized licensing. If your certificate has not yet been registered, 
                you may proceed with a placeholder hash for testing purposes. In production, this will be filled based on your verified IP record.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* IP Registration Certificate Hash - Optional for now */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="h-5 w-5 text-blue-600" />
            IP Certificate Hash
            <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">Optional (Testing)</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <Label htmlFor="ipCertificateHash" className="flex items-center gap-1">
              IP Certificate Hash
            </Label>
            <div className="flex gap-2">
              <Input
                id="ipCertificateHash"
                value={data.ipCertificateHash || ''}
                onChange={(e) => onChange({ ...data, ipCertificateHash: e.target.value })}
                placeholder="0x1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v3w4x5y6z7a8b9c0d1e2f... (optional for testing)"
                className="font-mono text-sm"
              />
              <Button variant="outline" size="sm">
                <Upload className="h-4 w-4 mr-2" />
                Upload
              </Button>
            </div>
          </div>
          
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start gap-2">
              <Info className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <h4 className="font-semibold text-blue-800">Important Note</h4>
                <p className="text-sm text-blue-700 mt-1">
                  This hash must correspond to your previously registered IP certificate. It is not the same as the digital certificate of ownership. 
                  Linking the two ensures enhanced authenticity and security for both owners and buyers.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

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
          {/* Geographic Zone Selection - Fixed */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-blue-600" />
                Geographic Zone Selection
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {geographicZones.map((zone) => {
                  const isSelected = selectedZones.includes(zone.name);
                  return (
                    <Button
                      key={zone.name}
                      variant="outline"
                      onClick={() => toggleZone(zone.name)}
                      className={`p-4 h-auto flex flex-col items-center gap-2 transition-all ${
                        isSelected 
                          ? 'ring-2 ring-blue-500 bg-blue-50 border-blue-300' 
                          : zone.color
                      } hover:opacity-80`}
                    >
                      <div className="font-semibold text-center text-xs leading-tight">
                        {zone.name}
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {zone.countries.length} countries
                      </Badge>
                    </Button>
                  );
                })}
              </div>

              {/* Selected Countries Display - Fixed Persistence */}
              {selectedCountries.length > 0 && (
                <div className="space-y-3">
                  <Label className="text-base font-medium">Selected Countries ({selectedCountries.length})</Label>
                  <div className="p-4 bg-gray-50 rounded-lg border">
                    <div className="flex flex-wrap gap-2">
                      {selectedCountries.map((country) => (
                        <Badge key={country} variant="secondary" className="text-xs flex items-center gap-1">
                          {country}
                          <X 
                            className="h-3 w-3 cursor-pointer hover:text-red-500" 
                            onClick={() => removeCountry(country)}
                          />
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {selectedZones.length > 0 && (
                <div className="space-y-3">
                  <Label className="text-base font-medium">Selected Zones</Label>
                  <div className="flex flex-wrap gap-2">
                    {selectedZones.map((zoneName) => (
                      <Badge key={zoneName} variant="outline" className="text-xs">
                        {zoneName}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Custom Enforcement Rules - Fixed */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-purple-500" />
                Custom Enforcement Rules
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                  Valid
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <Label htmlFor="customRules">Define Custom Rules</Label>
                <textarea
                  id="customRules"
                  className="w-full p-3 border rounded-lg resize-none"
                  rows={4}
                  placeholder="Enter custom licensing rules and restrictions..."
                  value={data.customRulesText || ''}
                  onChange={(e) => onChange({ ...data, customRulesText: e.target.value })}
                />
              </div>
              
              <div className="flex items-center gap-2">
                <Switch
                  checked={data.autoEnforcement}
                  onCheckedChange={(checked) => onChange({ ...data, autoEnforcement: checked })}
                />
                <Label className="text-sm">Enable automatic enforcement</Label>
              </div>
            </CardContent>
          </Card>

          {/* Licensing Tier Configuration - Fixed */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-green-500" />
                Licensing Tier Configuration
                <Badge variant="outline" className="text-xs">Max 4 Tiers</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600">
                  Configure up to 4 licensing tiers with different pricing and permissions
                </p>
                <Button
                  onClick={addLicensingTier}
                  disabled={licensingTiers.length >= 4}
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <Plus className="h-4 w-4" />
                  Add Tier
                </Button>
              </div>

              <div className="space-y-4">
                {licensingTiers.map((tier: any, index: number) => (
                  <Card key={tier.id} className="border border-gray-200">
                    <CardContent className="p-4">
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                        <div className="md:col-span-3">
                          <Label className="text-xs">Tier Name</Label>
                          <select
                            value={tier.name}
                            onChange={(e) => updateLicensingTier(tier.id, 'name', e.target.value)}
                            className="w-full p-2 border rounded text-sm"
                          >
                            <option value="">Select tier type</option>
                            {tierOptions.map(option => (
                              <option key={option} value={option}>{option}</option>
                            ))}
                          </select>
                        </div>
                        
                        <div className="md:col-span-2">
                          <Label className="text-xs">Price ($)</Label>
                          <Input
                            type="number"
                            value={tier.price}
                            onChange={(e) => updateLicensingTier(tier.id, 'price', Number(e.target.value))}
                            min="0"
                          />
                        </div>
                        
                        <div className="md:col-span-6">
                          <Label className="text-xs">Description</Label>
                          <Input
                            value={tier.description}
                            onChange={(e) => updateLicensingTier(tier.id, 'description', e.target.value)}
                            placeholder="Describe the tier permissions..."
                          />
                        </div>
                        
                        <div className="md:col-span-1 flex items-end">
                          <Button
                            onClick={() => removeLicensingTier(tier.id)}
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
            </CardContent>
          </Card>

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

          {/* Rules Syntax Assistant */}
          <RulesSyntaxAssistant 
            customRules={customRules}
            onRulesChange={(rules) => {
              setCustomRules(rules);
              onChange({ ...data, customRules: rules });
            }}
          />

          {/* Territory Selection & Licensing Control */}
          <TerritorySelector data={data} onChange={onChange} />

          {/* Territory-Based Pricing */}
          <TerritoryBasedPricing data={data} onChange={onChange} />

          {/* Payment Method Selection with Bank Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-blue-500" />
                Payment Method for Royalties & Secondary Sales *
                <Badge variant="destructive" className="text-xs">Required</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { method: 'stripe', title: 'Stripe', description: 'Fast, secure payments' },
                  { method: 'bank', title: 'Bank Transfer', description: 'Direct bank transfer' },
                  { method: 'paypal', title: 'PayPal', description: 'PayPal account' }
                ].map(({ method, title, description }) => (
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
                      <h4 className="font-semibold">{title}</h4>
                      <p className="text-sm text-gray-600">{description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {!data.paymentMethod && (
                <p className="text-sm text-red-600 flex items-center gap-1">
                  <AlertTriangle className="h-4 w-4" />
                  Please select a payment method to continue
                </p>
              )}

              {/* Payment Details Forms */}
              {data.paymentMethod && (
                <Card className="bg-gray-50">
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {data.paymentMethod === 'stripe' && 'Stripe Account Details'}
                      {data.paymentMethod === 'bank' && 'Bank Account Details'}
                      {data.paymentMethod === 'paypal' && 'PayPal Account Details'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {data.paymentMethod === 'stripe' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label>Stripe Account ID *</Label>
                          <Input 
                            placeholder="acct_..." 
                            value={data.paymentDetails?.stripeAccountId || ''}
                            onChange={(e) => onChange({
                              ...data,
                              paymentDetails: { ...data.paymentDetails, stripeAccountId: e.target.value }
                            })}
                            required
                          />
                        </div>
                        <div>
                          <Label>Connected Account Email *</Label>
                          <Input 
                            type="email" 
                            placeholder="your@stripe-email.com"
                            value={data.paymentDetails?.stripeEmail || ''}
                            onChange={(e) => onChange({
                              ...data,
                              paymentDetails: { ...data.paymentDetails, stripeEmail: e.target.value }
                            })}
                            required
                          />
                        </div>
                      </div>
                    )}

                    {data.paymentMethod === 'bank' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label>Bank Name *</Label>
                          <Input 
                            placeholder="Bank of America"
                            value={data.paymentDetails?.bankName || ''}
                            onChange={(e) => onChange({
                              ...data,
                              paymentDetails: { ...data.paymentDetails, bankName: e.target.value }
                            })}
                            required
                          />
                        </div>
                        <div>
                          <Label>Account Number *</Label>
                          <Input 
                            placeholder="**** **** **** 1234"
                            value={data.paymentDetails?.accountNumber || ''}
                            onChange={(e) => onChange({
                              ...data,
                              paymentDetails: { ...data.paymentDetails, accountNumber: e.target.value }
                            })}
                            required
                          />
                        </div>
                        <div>
                          <Label>Routing Number *</Label>
                          <Input 
                            placeholder="123456789"
                            value={data.paymentDetails?.routingNumber || ''}
                            onChange={(e) => onChange({
                              ...data,
                              paymentDetails: { ...data.paymentDetails, routingNumber: e.target.value }
                            })}
                            required
                          />
                        </div>
                        <div>
                          <Label>SWIFT Code (International)</Label>
                          <Input 
                            placeholder="BOFAUS3N"
                            value={data.paymentDetails?.swiftCode || ''}
                            onChange={(e) => onChange({
                              ...data,
                              paymentDetails: { ...data.paymentDetails, swiftCode: e.target.value }
                            })}
                          />
                        </div>
                      </div>
                    )}

                    {data.paymentMethod === 'paypal' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label>PayPal Email *</Label>
                          <Input 
                            type="email" 
                            placeholder="your@paypal-email.com"
                            value={data.paymentDetails?.paypalEmail || ''}
                            onChange={(e) => onChange({
                              ...data,
                              paymentDetails: { ...data.paymentDetails, paypalEmail: e.target.value }
                            })}
                            required
                          />
                        </div>
                        <div>
                          <Label>PayPal Merchant ID (Optional)</Label>
                          <Input 
                            placeholder="merchant-id-123"
                            value={data.paymentDetails?.paypalMerchantId || ''}
                            onChange={(e) => onChange({
                              ...data,
                              paymentDetails: { ...data.paymentDetails, paypalMerchantId: e.target.value }
                            })}
                          />
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>

          {/* AI Market Valuation */}
          <AIMarketValuation data={data} onChange={onChange} />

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
                  <div className="ml-4">"ipCertificateHash": "{data.ipCertificateHash || 'OPTIONAL_FOR_TESTING'}",</div>
                  <div className="ml-4">"title": "{data.title || 'Your IP Title'}",</div>
                  <div className="ml-4">"creator": "{data.creatorName}",</div>
                  <div className="ml-4">"paymentMethod": "{data.paymentMethod || 'stripe'}",</div>
                  <div className="ml-4">"royalty": {data.royaltyPercentage || 10},</div>
                  <div className="ml-4">"globalLicense": {data.territorySettings?.globalLicense !== false ? 'true' : 'false'},</div>
                  <div className="ml-4">"territories": {JSON.stringify(data.territorySettings?.selectedCountries || [])},</div>
                  <div className="ml-4">"ruleEnforcement": {data.autoRuleCheckingEnabled ? 'true' : 'false'},</div>
                  <div className="ml-4">"detectedRules": {JSON.stringify(detectedRules.length)},</div>
                  <div className="ml-4">"customRules": {JSON.stringify(customRules.length)},</div>
                  <div className="ml-4">"certificateGenerated": {data.certificateGenerated ? 'true' : 'false'},</div>
                  <div className="ml-4">"estimatedValue": {data.estimatedValue || 0},</div>
                  <div className="ml-4">"estimatedTerritoryRevenue": {data.estimatedTerritoryRevenue || 0},</div>
                  <div className="ml-4">"licensingTiers": {JSON.stringify(licensingTiers.length)},</div>
                  <div className="ml-4">"selectedZones": {JSON.stringify(selectedZones)},</div>
                  <div className="ml-4">"selectedCountries": {JSON.stringify(selectedCountries)},</div>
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
