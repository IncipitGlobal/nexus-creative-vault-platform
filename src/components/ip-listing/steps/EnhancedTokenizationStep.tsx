
import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { 
  Sparkles, Shield, Globe, MapPin, Upload, FileText, Brain,
  Plus, Trash2, Settings, CheckCircle, AlertTriangle, DollarSign, Search,
  QrCode, Hash, Calendar, User, Building, Zap, Lock, Info, Calculator,
  TrendingUp, Lightbulb, BarChart3, Users, MessageSquare, Eye
} from 'lucide-react';
import { DigitalCertificatePreview } from '../DigitalCertificatePreview';
import { RulesSyntaxAssistant } from '../RulesSyntaxAssistant';
import { TerritorySelector } from '../TerritorySelector';
import { AIPoweredPricingSuggestions } from '../AIPoweredPricingSuggestions';

interface EnhancedTokenizationStepProps {
  data: any;
  onChange: (data: any) => void;
}

export const EnhancedTokenizationStep: React.FC<EnhancedTokenizationStepProps> = ({ data, onChange }) => {
  const [showRuleAnalysis, setShowRuleAnalysis] = useState(false);
  const [detectedRules, setDetectedRules] = useState(data.detectedRules || []);
  const [customRules, setCustomRules] = useState(data.customRules || []);
  const [qrCodeGenerated, setQrCodeGenerated] = useState(false);
  const [aiMarketValuation, setAiMarketValuation] = useState(data.aiMarketValuation || null);

  const generateTokenId = () => {
    const timestamp = Date.now();
    const creatorId = "AC001";
    return `IGL-NEXUS-2024-${creatorId}-${timestamp}`;
  };

  const generateQRCode = () => {
    const certificateId = data.certificateId || 'CERT-' + Date.now();
    const verificationUrl = `https://igl-nexus.com/verify/${certificateId}`;
    
    // Simulate QR code generation
    setQrCodeGenerated(true);
    onChange({
      ...data,
      qrCode: {
        certificateId,
        verificationUrl,
        generated: true,
        timestamp: new Date().toISOString()
      }
    });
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

  const generateAIMarketValuation = () => {
    const mockValuation = {
      estimatedValue: Math.floor(Math.random() * 50000) + 10000,
      confidenceLevel: Math.floor(Math.random() * 30) + 70,
      marketFactors: [
        { factor: 'IP Category Demand', impact: '+15%', score: 8.5 },
        { factor: 'Legal Protection Strength', impact: '+8%', score: 7.2 },
        { factor: 'Market Saturation', impact: '-5%', score: 6.8 },
        { factor: 'Creator Reputation', impact: '+12%', score: 8.0 }
      ],
      ruleComplexity: {
        score: 7.5,
        impact: 'Medium',
        description: 'Balanced rule structure enhances market appeal'
      },
      territoryValue: {
        globalPotential: '$45,000',
        selectedTerritories: data.territorySettings?.selectedCountries?.length || 0,
        premiumMarkets: ['United States', 'Germany', 'Japan'].filter(country => 
          data.territorySettings?.selectedCountries?.includes(country)
        ).length
      }
    };

    setAiMarketValuation(mockValuation);
    onChange({
      ...data,
      aiMarketValuation: mockValuation,
      estimatedValue: mockValuation.estimatedValue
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

          {/* Social Performance Monitoring Section - NEW */}
          <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-indigo-600" />
                Social Performance Monitoring
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 bg-indigo-100 rounded-lg border border-indigo-200">
                <div className="flex items-start gap-2 mb-3">
                  <Info className="h-5 w-5 text-indigo-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-indigo-800">Why Add This</h4>
                    <p className="text-sm text-indigo-700 mt-1">
                      Creators need to track how their tokenized IP license resonates with audiences, engagement rates, 
                      media coverage, sentiment trends, brand protections, and demographic reach. Essential data for IP valuation and licensing decisions.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200">
                    <div className="flex items-center gap-3">
                      <MessageSquare className="h-5 w-5 text-blue-600" />
                      <div>
                        <h4 className="font-medium">Social Media Activity Tracking</h4>
                        <p className="text-sm text-gray-600">Monitor engagement across platforms</p>
                      </div>
                    </div>
                    <Switch
                      checked={data.socialTracking?.activityTracking || false}
                      onCheckedChange={(enabled) => onChange({
                        ...data,
                        socialTracking: {
                          ...data.socialTracking,
                          activityTracking: enabled
                        }
                      })}
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200">
                    <div className="flex items-center gap-3">
                      <Search className="h-5 w-5 text-green-600" />
                      <div>
                        <h4 className="font-medium">Brand Mentions Monitoring</h4>
                        <p className="text-sm text-gray-600">Track IP mentions and references</p>
                      </div>
                    </div>
                    <Switch
                      checked={data.socialTracking?.brandMentions || false}
                      onCheckedChange={(enabled) => onChange({
                        ...data,
                        socialTracking: {
                          ...data.socialTracking,
                          brandMentions: enabled
                        }
                      })}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200">
                    <div className="flex items-center gap-3">
                      <TrendingUp className="h-5 w-5 text-purple-600" />
                      <div>
                        <h4 className="font-medium">Press Sentiment Analysis</h4>
                        <p className="text-sm text-gray-600">Analyze media coverage sentiment</p>
                      </div>
                    </div>
                    <Switch
                      checked={data.socialTracking?.sentimentAnalysis || false}
                      onCheckedChange={(enabled) => onChange({
                        ...data,
                        socialTracking: {
                          ...data.socialTracking,
                          sentimentAnalysis: enabled
                        }
                      })}
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200">
                    <div className="flex items-center gap-3">
                      <Users className="h-5 w-5 text-orange-600" />
                      <div>
                        <h4 className="font-medium">Audience Gender Demographics</h4>
                        <p className="text-sm text-gray-600">Track audience composition</p>
                      </div>
                    </div>
                    <Switch
                      checked={data.socialTracking?.demographics || false}
                      onCheckedChange={(enabled) => onChange({
                        ...data,
                        socialTracking: {
                          ...data.socialTracking,
                          demographics: enabled
                        }
                      })}
                    />
                  </div>
                </div>
              </div>

              {(data.socialTracking?.activityTracking || data.socialTracking?.brandMentions || 
                data.socialTracking?.sentimentAnalysis || data.socialTracking?.demographics) && (
                <Card className="bg-white border border-indigo-200">
                  <CardContent className="p-4">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Eye className="h-4 w-4 text-indigo-600" />
                      Active Monitoring Services
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {data.socialTracking?.activityTracking && (
                        <Badge variant="outline" className="bg-blue-50 text-blue-800 border-blue-200">
                          <MessageSquare className="h-3 w-3 mr-1" />
                          Activity Tracking
                        </Badge>
                      )}
                      {data.socialTracking?.brandMentions && (
                        <Badge variant="outline" className="bg-green-50 text-green-800 border-green-200">
                          <Search className="h-3 w-3 mr-1" />
                          Brand Mentions
                        </Badge>
                      )}
                      {data.socialTracking?.sentimentAnalysis && (
                        <Badge variant="outline" className="bg-purple-50 text-purple-800 border-purple-200">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          Sentiment Analysis
                        </Badge>
                      )}
                      {data.socialTracking?.demographics && (
                        <Badge variant="outline" className="bg-orange-50 text-orange-800 border-orange-200">
                          <Users className="h-3 w-3 mr-1" />
                          Demographics
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>

          {/* AI-Powered Pricing Suggestions */}
          <AIPoweredPricingSuggestions data={data} onChange={onChange} />

          {/* AI Market Valuation with Rule Impact Calculator - NEW */}
          <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-green-600" />
                AI Market Valuation with Rule Impact Calculator
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-green-100 rounded-lg border border-green-200">
                <div>
                  <h4 className="font-semibold text-green-800">Generate Comprehensive Market Analysis</h4>
                  <p className="text-sm text-green-600">
                    AI analyzes your IP rules, territory selection, and market conditions to provide accurate valuation
                  </p>
                </div>
                <Button
                  onClick={generateAIMarketValuation}
                  disabled={!data.description || aiMarketValuation}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <Calculator className="h-4 w-4 mr-2" />
                  {aiMarketValuation ? 'Analysis Complete' : 'Analyze Market Value'}
                </Button>
              </div>

              {aiMarketValuation && (
                <Card className="bg-white border border-green-200">
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div className="text-center p-4 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg">
                        <DollarSign className="h-8 w-8 mx-auto mb-2" />
                        <div className="text-3xl font-bold">${aiMarketValuation.estimatedValue.toLocaleString()}</div>
                        <div className="text-sm opacity-90">Estimated Market Value</div>
                        <Badge className="mt-2 bg-white/20 text-white">
                          {aiMarketValuation.confidenceLevel}% Confidence
                        </Badge>
                      </div>
                      
                      <div className="space-y-3">
                        <h4 className="font-semibold flex items-center gap-2">
                          <TrendingUp className="h-4 w-4 text-green-600" />
                          Market Factors Analysis
                        </h4>
                        {aiMarketValuation.marketFactors.map((factor: any, index: number) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                            <span className="text-sm font-medium">{factor.factor}</span>
                            <div className="flex items-center gap-2">
                              <Badge variant={factor.impact.startsWith('+') ? 'default' : 'secondary'}>
                                {factor.impact}
                              </Badge>
                              <span className="text-xs text-gray-500">{factor.score}/10</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="text-center p-3 bg-purple-50 rounded-lg">
                        <div className="text-lg font-bold text-purple-600">{aiMarketValuation.ruleComplexity.score}/10</div>
                        <div className="text-xs text-purple-700">Rule Complexity Score</div>
                      </div>
                      <div className="text-center p-3 bg-blue-50 rounded-lg">
                        <div className="text-lg font-bold text-blue-600">{aiMarketValuation.territoryValue.selectedTerritories}</div>
                        <div className="text-xs text-blue-700">Selected Territories</div>
                      </div>
                      <div className="text-center p-3 bg-orange-50 rounded-lg">
                        <div className="text-lg font-bold text-orange-600">{aiMarketValuation.territoryValue.premiumMarkets}</div>
                        <div className="text-xs text-orange-700">Premium Markets</div>
                      </div>
                    </div>

                    <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Info className="h-4 w-4 text-purple-600" />
                        <h4 className="font-semibold text-purple-800">Rule Impact Assessment</h4>
                      </div>
                      <p className="text-sm text-purple-700 mb-2">{aiMarketValuation.ruleComplexity.description}</p>
                      <div className="text-sm text-purple-600">
                        <strong>Global Market Potential:</strong> {aiMarketValuation.territoryValue.globalPotential}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>

          {/* QR Code Generation */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <QrCode className="h-5 w-5 text-green-600" />
                Certificate Verification QR Code
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                <div>
                  <h4 className="font-semibold text-green-800">Generate Verification QR Code</h4>
                  <p className="text-sm text-green-600">
                    Create a QR code for easy certificate verification and authenticity checks
                  </p>
                </div>
                <Button
                  onClick={generateQRCode}
                  disabled={qrCodeGenerated || data.qrCode?.generated}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <QrCode className="h-4 w-4 mr-2" />
                  {qrCodeGenerated || data.qrCode?.generated ? 'Generated' : 'Generate QR'}
                </Button>
              </div>

              {(qrCodeGenerated || data.qrCode?.generated) && (
                <Card className="bg-white border border-green-200">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center">
                        <QrCode className="h-12 w-12 text-gray-500" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-green-800 mb-2">QR Code Generated Successfully</h4>
                        <p className="text-sm text-gray-600 mb-2">
                          Certificate ID: {data.qrCode?.certificateId || data.certificateId}
                        </p>
                        <p className="text-sm text-gray-600 mb-2">
                          Verification URL: {data.qrCode?.verificationUrl}
                        </p>
                        <Badge variant="outline" className="bg-green-50 text-green-800">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Ready for Certificate
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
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
                  <div className="ml-4">"ipowner": "{data.creatorName}",</div>
                  <div className="ml-4">"royalty": {data.royaltyPercentage || 10},</div>
                  <div className="ml-4">"globalLicense": {data.territorySettings?.globalLicense !== false ? 'true' : 'false'},</div>
                  <div className="ml-4">"territories": {JSON.stringify(data.territorySettings?.selectedCountries || [])},</div>
                  <div className="ml-4">"excludedTerritories": {JSON.stringify(data.territorySettings?.excludedTerritories || [])},</div>
                  <div className="ml-4">"ruleEnforcement": {data.autoRuleCheckingEnabled ? 'true' : 'false'},</div>
                  <div className="ml-4">"detectedRules": {JSON.stringify(detectedRules.length)},</div>
                  <div className="ml-4">"customRules": {JSON.stringify(customRules.length)},</div>
                  <div className="ml-4">"socialTracking": {JSON.stringify(data.socialTracking || {})},</div>
                  <div className="ml-4">"qrCodeGenerated": {data.qrCode?.generated ? 'true' : 'false'},</div>
                  <div className="ml-4">"verificationUrl": "{data.qrCode?.verificationUrl || 'N/A'}",</div>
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
