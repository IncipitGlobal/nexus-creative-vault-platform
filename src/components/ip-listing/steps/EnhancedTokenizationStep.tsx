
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
  QrCode, Hash, Calendar, User, Building, Zap, Lock, Info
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

      {/* IP Registration Certificate Hash - Required Field */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="h-5 w-5 text-red-600" />
            IP Certificate Hash *
            <Badge variant="destructive" className="text-xs">Required</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <Label htmlFor="ipCertificateHash" className="flex items-center gap-1">
              IP Certificate Hash *
              <span className="text-red-500">*</span>
            </Label>
            <div className="flex gap-2">
              <Input
                id="ipCertificateHash"
                value={data.ipCertificateHash || ''}
                onChange={(e) => onChange({ ...data, ipCertificateHash: e.target.value })}
                placeholder="0x1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v3w4x5y6z7a8b9c0d1e2f..."
                className="font-mono text-sm"
                required
              />
              <Button variant="outline" size="sm">
                <Upload className="h-4 w-4 mr-2" />
                Upload
              </Button>
            </div>
            {!data.ipCertificateHash && (
              <p className="text-sm text-red-600 flex items-center gap-1">
                <AlertTriangle className="h-4 w-4" />
                This field is required to proceed with tokenization
              </p>
            )}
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
                  <div className="ml-4">"ipCertificateHash": "{data.ipCertificateHash || 'REQUIRED'}",</div>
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
