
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
  Sparkles, Shield, Globe, MapPin, CreditCard, Upload, FileText, Brain,
  Plus, Trash2, Settings, CheckCircle, AlertTriangle, DollarSign, Search,
  QrCode, Hash, Calendar, User, Building, Zap, Lock
} from 'lucide-react';
import { DigitalCertificatePreview } from '../DigitalCertificatePreview';
import { RulesSyntaxAssistant } from '../RulesSyntaxAssistant';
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
  const [territorySearch, setTerritorySearch] = useState('');

  const countries = [
    'United States', 'Canada', 'United Kingdom', 'Germany', 'France', 'Italy', 'Spain',
    'Netherlands', 'Sweden', 'Norway', 'Denmark', 'Japan', 'South Korea', 'China',
    'India', 'Australia', 'New Zealand', 'Brazil', 'Mexico', 'Argentina', 'Russia',
    'South Africa', 'Egypt', 'UAE', 'Saudi Arabia', 'Israel', 'Turkey', 'Poland',
    'Switzerland', 'Austria', 'Belgium', 'Portugal', 'Ireland', 'Finland', 'Czech Republic',
    'Hungary', 'Romania', 'Bulgaria', 'Croatia', 'Greece', 'Slovakia', 'Slovenia',
    'Lithuania', 'Latvia', 'Estonia', 'Luxembourg', 'Malta', 'Cyprus', 'Iceland',
    'Thailand', 'Vietnam', 'Philippines', 'Indonesia', 'Malaysia', 'Taiwan', 'Hong Kong'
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

  const filteredCountries = countries.filter(country => 
    country.toLowerCase().includes(territorySearch.toLowerCase())
  );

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

  return (
    <div className="space-y-8">
      {/* Critical Instruction */}
      <Card className="border-2 border-amber-300 bg-gradient-to-r from-amber-50 to-yellow-50">
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-6 w-6 text-amber-600 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-amber-800 mb-2">
                Critical Instruction - Step 1
              </h3>
              <p className="text-amber-700">
                <strong>Before tokenizing your IP, it must first be certified by the IGL Nexus IP Global Registration System.</strong> 
                This ensures legal and verifiable ownership before any licensing or revenue operations begin. 
                Upload your IP Registration Certificate Hash below to proceed.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* IP Registration Certificate Hash */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="h-5 w-5 text-red-600" />
            IP Registration Certificate Hash
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start gap-2">
              <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <h4 className="font-semibold text-blue-800">Security & Verification Note</h4>
                <p className="text-sm text-blue-700 mt-1">
                  This hash links your registered IP to its ownership certificate, providing extra security for IP owners and buyers. 
                  This is separate from the Digital Certificate of Ownership that will be generated upon completion.
                </p>
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            <Label htmlFor="registrationHash">Registration Certificate Hash</Label>
            <div className="flex gap-2">
              <Input
                id="registrationHash"
                value={data.registrationCertificateHash || ''}
                onChange={(e) => onChange({ ...data, registrationCertificateHash: e.target.value })}
                placeholder="Enter your IP registration certificate hash..."
                className="font-mono text-sm"
              />
              <Button variant="outline" size="sm">
                <Upload className="h-4 w-4 mr-2" />
                Upload
              </Button>
            </div>
            <p className="text-xs text-gray-500">
              Obtain this hash from your original IP registration documentation or legal filing.
            </p>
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
                  {/* Worldwide Country Selection */}
                  <div>
                    <Label className="text-base font-medium mb-3 block">Individual Countries (Worldwide)</Label>
                    <div className="relative mb-3">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        value={territorySearch}
                        onChange={(e) => setTerritorySearch(e.target.value)}
                        placeholder="Search countries worldwide..."
                        className="pl-10"
                      />
                    </div>
                    <div className="max-h-60 overflow-y-auto border rounded-lg p-3">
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
            </CardContent>
          </Card>

          {/* Territory-Based Pricing */}
          <TerritoryBasedPricing data={data} onChange={onChange} />

          {/* Payment Method Selection with Bank Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-blue-500" />
                Payment Method for Royalties & Secondary Sales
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
                          <Label>Stripe Account ID</Label>
                          <Input 
                            placeholder="acct_..." 
                            value={data.paymentDetails?.stripeAccountId || ''}
                            onChange={(e) => onChange({
                              ...data,
                              paymentDetails: { ...data.paymentDetails, stripeAccountId: e.target.value }
                            })}
                          />
                        </div>
                        <div>
                          <Label>Connected Account Email</Label>
                          <Input 
                            type="email" 
                            placeholder="your@stripe-email.com"
                            value={data.paymentDetails?.stripeEmail || ''}
                            onChange={(e) => onChange({
                              ...data,
                              paymentDetails: { ...data.paymentDetails, stripeEmail: e.target.value }
                            })}
                          />
                        </div>
                      </div>
                    )}

                    {data.paymentMethod === 'bank' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label>Bank Name</Label>
                          <Input 
                            placeholder="Bank of America"
                            value={data.paymentDetails?.bankName || ''}
                            onChange={(e) => onChange({
                              ...data,
                              paymentDetails: { ...data.paymentDetails, bankName: e.target.value }
                            })}
                          />
                        </div>
                        <div>
                          <Label>Account Number</Label>
                          <Input 
                            placeholder="**** **** **** 1234"
                            value={data.paymentDetails?.accountNumber || ''}
                            onChange={(e) => onChange({
                              ...data,
                              paymentDetails: { ...data.paymentDetails, accountNumber: e.target.value }
                            })}
                          />
                        </div>
                        <div>
                          <Label>Routing Number</Label>
                          <Input 
                            placeholder="123456789"
                            value={data.paymentDetails?.routingNumber || ''}
                            onChange={(e) => onChange({
                              ...data,
                              paymentDetails: { ...data.paymentDetails, routingNumber: e.target.value }
                            })}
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
                          <Label>PayPal Email</Label>
                          <Input 
                            type="email" 
                            placeholder="your@paypal-email.com"
                            value={data.paymentDetails?.paypalEmail || ''}
                            onChange={(e) => onChange({
                              ...data,
                              paymentDetails: { ...data.paymentDetails, paypalEmail: e.target.value }
                            })}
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
                  <div className="ml-4">"registrationHash": "{data.registrationCertificateHash || 'PENDING'}",</div>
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
