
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
  const [qrCodeGenerated, setQrCodeGenerated] = useState(false);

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

  const addCustomRule = () => {
    const newRule = {
      id: Date.now(),
      type: 'Restriction',
      rule: '',
      enforceable: true
    };
    const updatedRules = [...customRules, newRule];
    setCustomRules(updatedRules);
    onChange({ ...data, customRules: updatedRules });
  };

  const updateCustomRule = (id: number, field: string, value: any) => {
    const updatedRules = customRules.map((rule: any) => 
      rule.id === id ? { ...rule, [field]: value } : rule
    );
    setCustomRules(updatedRules);
    onChange({ ...data, customRules: updatedRules });
  };

  const removeCustomRule = (id: number) => {
    const updatedRules = customRules.filter((rule: any) => rule.id !== id);
    setCustomRules(updatedRules);
    onChange({ ...data, customRules: updatedRules });
  };

  const generateQRCode = () => {
    const certificateId = data.certificateId || `CERT-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`;
    const verificationUrl = `https://verify.iglnexus.com/certificate/${certificateId}`;
    
    setQrCodeGenerated(true);
    onChange({
      ...data,
      certificateId,
      verificationUrl,
      qrCodeGenerated: true,
      qrCodeData: {
        certificateId,
        verificationUrl,
        timestamp: new Date().toISOString(),
        ipTitle: data.title,
        creator: data.creatorName
      }
    });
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

          {/* Enhanced Rules Syntax Assistant */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-purple-500" />
                Enhanced Rule Syntax Helper & Examples
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Commercial Usage Rules */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-blue-600">Commercial Usage Rules</h4>
                  <div className="space-y-2">
                    {[
                      "Commercial use allowed for technology companies only",
                      "No usage in gambling or adult entertainment industries", 
                      "Requires revenue share of 5% for commercial use over $100k",
                      "License fee increases by 2x for Fortune 500 companies",
                      "Startups with <50 employees get 50% discount",
                      "Educational institutions receive free usage rights",
                      "Non-profit organizations exempt from licensing fees"
                    ].map((example, index) => (
                      <div key={index} className="p-2 bg-blue-50 rounded text-sm hover:bg-blue-100 cursor-pointer border border-blue-200">
                        "{example}"
                      </div>
                    ))}
                  </div>
                </div>

                {/* Attribution & Credit Rules */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-green-600">Attribution & Credit Rules</h4>
                  <div className="space-y-2">
                    {[
                      "Creator attribution required in all public displays",
                      "Link back to original work required for online usage",
                      "Copyright notice must remain visible and unmodified",
                      "Creator name must appear in 12pt font minimum",
                      "Social media posts must tag @creatorhandle",
                      "Credit line: 'Artwork by [Creator] - IGL Nexus Licensed'",
                      "Attribution waiver available for premium license tier"
                    ].map((example, index) => (
                      <div key={index} className="p-2 bg-green-50 rounded text-sm hover:bg-green-100 cursor-pointer border border-green-200">
                        "{example}"
                      </div>
                    ))}
                  </div>
                </div>

                {/* Geographic & Territory Rules */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-orange-600">Geographic & Territory Rules</h4>
                  <div className="space-y-2">
                    {[
                      "Usage restricted in China and Russia for political content",
                      "EU GDPR compliance required for data-related usage",
                      "US market exclusive licensing available",
                      "Asia-Pacific region requires local partner approval",
                      "Middle East usage subject to cultural sensitivity review",
                      "Latin America licensing through authorized distributors only",
                      "Global usage permitted except embargoed countries"
                    ].map((example, index) => (
                      <div key={index} className="p-2 bg-orange-50 rounded text-sm hover:bg-orange-100 cursor-pointer border border-orange-200">
                        "{example}"
                      </div>
                    ))}
                  </div>
                </div>

                {/* Time-based & Temporal Rules */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-purple-600">Time-based & Temporal Rules</h4>
                  <div className="space-y-2">
                    {[
                      "License expires after 24 months of first usage",
                      "Exclusive usage rights for first 6 months after purchase",
                      "Usage tracking required monthly for commercial licenses",
                      "Renewal required annually with 30-day notice",
                      "Peak season (Dec-Jan) usage requires 2x license fee",
                      "Weekend and holiday usage unrestricted",
                      "Trial period: 30 days free usage for evaluation"
                    ].map((example, index) => (
                      <div key={index} className="p-2 bg-purple-50 rounded text-sm hover:bg-purple-100 cursor-pointer border border-purple-200">
                        "{example}"
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technical & Format Rules */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-red-600">Technical & Format Rules</h4>
                  <div className="space-y-2">
                    {[
                      "Maximum resolution 4K for standard license",
                      "Print usage limited to 300 DPI quality",
                      "Video usage: maximum 1080p resolution",
                      "No AI training or machine learning usage",
                      "Derivative works require separate licensing",
                      "Format conversion permitted for licensed usage",
                      "Bulk downloads limited to 10 files per month"
                    ].map((example, index) => (
                      <div key={index} className="p-2 bg-red-50 rounded text-sm hover:bg-red-100 cursor-pointer border border-red-200">
                        "{example}"
                      </div>
                    ))}
                  </div>
                </div>

                {/* Industry-Specific Rules */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-indigo-600">Industry-Specific Rules</h4>
                  <div className="space-y-2">
                    {[
                      "Healthcare usage requires FDA compliance certification",
                      "Financial services need regulatory approval documentation",
                      "Food & beverage industry: no allergen misrepresentation",
                      "Automotive sector: safety standard compliance required",
                      "Pharmaceutical: clinical trial data usage prohibited",
                      "Entertainment industry: union talent agreements apply",
                      "Government usage subject to security clearance levels"
                    ].map((example, index) => (
                      <div key={index} className="p-2 bg-indigo-50 rounded text-sm hover:bg-indigo-100 cursor-pointer border border-indigo-200">
                        "{example}"
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Custom Rule Builder with Guidelines */}
              <Card className="bg-gray-50 border-2 border-dashed border-gray-300">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between text-base">
                    Custom Enforcement Rules
                    <Button onClick={addCustomRule} variant="outline" size="sm">
                      <Plus className="h-3 w-3 mr-1" />
                      Add Rule
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Guidelines */}
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
                      <Info className="h-4 w-4" />
                      Rule Writing Guidelines
                    </h4>
                    <ul className="text-sm text-blue-700 space-y-1">
                      <li>• Be specific and measurable (avoid vague terms like "appropriate use")</li>
                      <li>• Include enforcement mechanisms (what happens if rule is violated)</li>
                      <li>• Consider legal enforceability in target territories</li>
                      <li>• Use clear, unambiguous language</li>
                      <li>• Reference specific industries, use cases, or restrictions</li>
                      <li>• Include timeframes and renewal conditions where applicable</li>
                    </ul>
                  </div>

                  {/* Custom Rules List */}
                  {customRules.length > 0 && (
                    <div className="space-y-3">
                      {customRules.map((rule: any, index: number) => (
                        <Card key={rule.id} className="border border-gray-200 bg-white">
                          <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                              {/* Progressive numbering */}
                              <div className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-800 rounded-full font-semibold text-sm">
                                {index + 1}
                              </div>
                              
                              <div className="flex-1 space-y-3">
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                                  <select 
                                    value={rule.type}
                                    onChange={(e) => updateCustomRule(rule.id, 'type', e.target.value)}
                                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                  >
                                    <option value="Restriction">Restriction</option>
                                    <option value="Permission">Permission</option>
                                    <option value="Requirement">Requirement</option>
                                    <option value="Territory">Territory</option>
                                  </select>
                                  
                                  <div className="md:col-span-3">
                                    <textarea
                                      value={rule.rule}
                                      onChange={(e) => updateCustomRule(rule.id, 'rule', e.target.value)}
                                      placeholder="Enter detailed licensing rule or condition..."
                                      rows={2}
                                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                  </div>
                                </div>
                              </div>
                              
                              <div className="flex items-center gap-2">
                                {/* Validation status */}
                                <Badge variant="outline" className="bg-green-50 text-green-800 border-green-200">
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  Valid
                                </Badge>
                                
                                {/* Delete button */}
                                <Button 
                                  variant="outline" 
                                  size="sm" 
                                  onClick={() => removeCustomRule(rule.id)}
                                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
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
                </CardContent>
              </Card>
            </CardContent>
          </Card>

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

          {/* QR Code Generation for Verification */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <QrCode className="h-5 w-5 text-blue-600" />
                Certificate Verification QR Code
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {!qrCodeGenerated ? (
                <div className="text-center py-6">
                  <div className="p-4 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                    <QrCode className="h-10 w-10 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Generate Verification QR Code</h3>
                  <p className="text-gray-600 mb-4">
                    Create a unique QR code for certificate verification and authenticity checking
                  </p>
                  <Button onClick={generateQRCode} className="bg-gradient-to-r from-blue-500 to-purple-500">
                    <QrCode className="h-4 w-4 mr-2" />
                    Generate QR Code
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Verification QR Code</h4>
                    <div className="flex justify-center">
                      <div className="w-48 h-48 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center shadow-lg border-2 border-blue-200">
                        <div className="text-center">
                          <QrCode className="h-24 w-24 text-gray-400 mx-auto mb-2" />
                          <p className="text-xs text-gray-500">QR Code Generated</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-center">
                      <Button variant="outline" size="sm">
                        Download QR Code
                      </Button>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold">Verification Details</h4>
                    <div className="space-y-3">
                      <div>
                        <Label className="text-sm font-medium text-gray-600">Certificate ID</Label>
                        <div className="mt-1 p-3 bg-gray-50 rounded border font-mono text-sm break-all">
                          {data.qrCodeData?.certificateId}
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-600">Verification URL</Label>
                        <div className="mt-1 p-3 bg-gray-50 rounded border text-sm break-all">
                          {data.qrCodeData?.verificationUrl}
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-600">Generated</Label>
                        <div className="mt-1 p-3 bg-gray-50 rounded border text-sm">
                          {data.qrCodeData?.timestamp && new Date(data.qrCodeData.timestamp).toLocaleString()}
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-2 text-green-800">
                        <CheckCircle className="h-4 w-4" />
                        <span className="font-semibold">QR Code Active</span>
                      </div>
                      <p className="text-sm text-green-700 mt-1">
                        This QR code can be used to verify certificate authenticity and access licensing information.
                      </p>
                    </div>
                  </div>
                </div>
              )}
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
