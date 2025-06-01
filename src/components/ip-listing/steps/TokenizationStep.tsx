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
import { 
  Coins, 
  Zap, 
  Shield, 
  TrendingUp, 
  DollarSign, 
  Clock, 
  Calculator,
  Sparkles,
  Lock,
  Globe,
  AlertTriangle,
  CheckCircle,
  Eye,
  FileText,
  Brain,
  Plus,
  Trash2,
  Info,
  BookOpen,
  Settings
} from 'lucide-react';

interface TokenizationStepProps {
  data: any;
  onChange: (data: any) => void;
}

export const TokenizationStep: React.FC<TokenizationStepProps> = ({ data, onChange }) => {
  const [showRuleAnalysis, setShowRuleAnalysis] = useState(false);
  const [detectedRules, setDetectedRules] = useState([]);
  const [showRuleSyntaxHelper, setShowRuleSyntaxHelper] = useState(false);
  const [customRules, setCustomRules] = useState(data.customRules || []);

  const generateTokenId = () => {
    const timestamp = Date.now();
    const creatorId = "AC001"; // This would come from user ID
    return `IGL-NEXUS-2024-${creatorId}-${timestamp}`;
  };

  const toggleTokenization = (enabled: boolean) => {
    const newData = {
      ...data,
      enableTokenization: enabled
    };
    
    if (enabled && !data.tokenId) {
      newData.tokenId = generateTokenId();
    }
    
    onChange(newData);
  };

  const analyzeDescriptionRules = () => {
    // Enhanced AI rule analysis
    const mockRules = [
      {
        type: 'Restriction',
        rule: 'No adult content usage',
        source: 'Description analysis',
        confidence: 95,
        enforceable: true,
        category: 'Content Guidelines'
      },
      {
        type: 'Permission',
        rule: 'Gaming industry usage allowed',
        source: 'Description analysis',
        confidence: 88,
        enforceable: true,
        category: 'Commercial Use'
      },
      {
        type: 'Requirement',
        rule: 'Attribution required for public display',
        source: 'Description analysis',
        confidence: 92,
        enforceable: true,
        category: 'Attribution'
      },
      {
        type: 'Territory',
        rule: 'Usage restricted in EU for commercial purposes',
        source: 'Description analysis',
        confidence: 78,
        enforceable: true,
        category: 'Geographic'
      }
    ];
    
    setDetectedRules(mockRules);
    setShowRuleAnalysis(true);
    
    onChange({
      ...data,
      detectedRules: mockRules,
      ruleEnforcementEnabled: true,
      autoRuleCheckingEnabled: true
    });
  };

  const addCustomRule = () => {
    const newRule = {
      id: Date.now(),
      type: 'Restriction',
      rule: '',
      priority: customRules.length + 1,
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

  const updateRoyalty = (percentage: number[]) => {
    onChange({
      ...data,
      royaltyPercentage: percentage[0]
    });
  };

  const mockAIValuation = () => {
    // Mock AI valuation - will be replaced with real AI API
    const estimatedValue = Math.floor(Math.random() * 3000) + 1500;
    const confidence = Math.floor(Math.random() * 20) + 80;
    
    onChange({
      ...data,
      estimatedValue,
      aiConfidence: confidence,
      valuationFactors: [
        'High visual quality detected',
        'Strong market demand for cyberpunk art',
        'Creator reputation score: Excellent',
        'Trending category performance',
        'Rule compliance score: Perfect'
      ]
    });
  };

  const ruleSyntaxExamples = [
    {
      category: 'Commercial Restrictions',
      examples: [
        'Commercial use allowed for technology companies only',
        'No usage in gambling or adult entertainment industries',
        'Requires revenue share of 5% for commercial use over $100k'
      ]
    },
    {
      category: 'Attribution Requirements',
      examples: [
        'Creator attribution required in all public displays',
        'Link back to original work required for online usage',
        'Copyright notice must remain visible and unmodified'
      ]
    },
    {
      category: 'Geographic Limitations',
      examples: [
        'Usage restricted in China and Russia for political content',
        'EU GDPR compliance required for data-related usage',
        'US market exclusive licensing available'
      ]
    },
    {
      category: 'Time-based Rules',
      examples: [
        'License expires after 24 months of first usage',
        'Exclusive usage rights for first 6 months after purchase',
        'Usage tracking required monthly for commercial licenses'
      ]
    }
  ];

  return (
    <div className="space-y-8">
      {/* IGL Nexus Tokenization Toggle */}
      <Card className="border-2 border-dashed border-purple-200 bg-gradient-to-r from-purple-50 via-blue-50 to-indigo-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-500 rounded-full">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Enable IGL Nexus Tokenization
              </h3>
              <p className="text-sm font-normal text-gray-600">
                Transform your IP into an immutable digital asset with AI-powered rule enforcement
              </p>
            </div>
            <Switch
              checked={data.enableTokenization}
              onCheckedChange={toggleTokenization}
              className="ml-auto"
            />
          </CardTitle>
        </CardHeader>
        
        {data.enableTokenization && (
          <CardContent className="pt-0">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-purple-200">
                <Shield className="h-8 w-8 text-purple-500" />
                <div>
                  <h4 className="font-semibold">Nexus Protection</h4>
                  <p className="text-sm text-gray-600">Immutable ownership proof</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-blue-200">
                <TrendingUp className="h-8 w-8 text-blue-500" />
                <div>
                  <h4 className="font-semibold">Enhanced Value</h4>
                  <p className="text-sm text-gray-600">Premium digital certification</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-indigo-200">
                <Brain className="h-8 w-8 text-indigo-500" />
                <div>
                  <h4 className="font-semibold">AI Rule Enforcement</h4>
                  <p className="text-sm text-gray-600">Smart usage monitoring</p>
                </div>
              </div>
            </div>

            {/* What is IGL Nexus */}
            <Card className="bg-gradient-to-r from-purple-100 to-indigo-100 border-purple-200">
              <CardContent className="p-4">
                <h4 className="font-semibold mb-2 text-purple-800">What is IGL Nexus Tokenization?</h4>
                <p className="text-sm text-purple-700 leading-relaxed">
                  IGL Nexus is our proprietary digital asset system that creates immutable certificates of ownership and authenticity. 
                  Unlike traditional blockchain solutions, Nexus uses advanced cryptographic signatures combined with our global 
                  registry network to ensure your intellectual property is protected, verifiable, and enforceable worldwide.
                </p>
              </CardContent>
            </Card>
          </CardContent>
        )}
      </Card>

      {data.enableTokenization && (
        <>
          {/* Enhanced AI Rule Enforcement System */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-purple-500" />
                Advanced Rule Enforcement & Monitoring
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Tokenized Rule Enforcement Toggle */}
              <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg border border-purple-200">
                <div>
                  <h4 className="font-semibold text-purple-800">Tokenized Rule Enforcement</h4>
                  <p className="text-sm text-purple-600">
                    Enable automatic rule checking and enforcement through the IGL Nexus system
                  </p>
                </div>
                <Switch
                  checked={data.autoRuleCheckingEnabled}
                  onCheckedChange={(enabled) => onChange({ ...data, autoRuleCheckingEnabled: enabled })}
                />
              </div>

              {/* Smart Rule Analysis */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <h4 className="font-semibold">Description Analysis</h4>
                  <Button 
                    onClick={analyzeDescriptionRules}
                    className="w-full bg-purple-600 hover:bg-purple-700"
                    disabled={!data.description}
                  >
                    <Brain className="h-4 w-4 mr-2" />
                    Analyze IP Description for Rules
                  </Button>
                  <p className="text-xs text-gray-500">
                    AI will parse your description for licensing rules, restrictions, and permissions
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold">Rule Syntax Helper</h4>
                  <Button 
                    variant="outline"
                    onClick={() => setShowRuleSyntaxHelper(!showRuleSyntaxHelper)}
                    className="w-full"
                  >
                    <BookOpen className="h-4 w-4 mr-2" />
                    {showRuleSyntaxHelper ? 'Hide' : 'Show'} Syntax Guide
                  </Button>
                  <p className="text-xs text-gray-500">
                    Learn how to write enforceable rules in your description
                  </p>
                </div>
              </div>

              {/* Rule Syntax Helper */}
              {showRuleSyntaxHelper && (
                <Card className="bg-gray-50">
                  <CardContent className="p-4">
                    <h4 className="font-semibold mb-3">Rule Writing Guide</h4>
                    <div className="space-y-4">
                      {ruleSyntaxExamples.map((category, index) => (
                        <div key={index}>
                          <h5 className="font-medium text-sm text-blue-800 mb-2">{category.category}</h5>
                          <div className="space-y-1">
                            {category.examples.map((example, exIndex) => (
                              <div key={exIndex} className="text-xs bg-white p-2 rounded border font-mono">
                                "{example}"
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Detected Rules */}
              {showRuleAnalysis && detectedRules.length > 0 && (
                <Card className="bg-gray-50">
                  <CardContent className="p-4">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      Detected Rules from Description
                    </h4>
                    <div className="space-y-3">
                      {detectedRules.map((rule: any, index: number) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-white rounded border">
                          <div className={`p-1 rounded-full ${
                            rule.type === 'Restriction' ? 'bg-red-100' :
                            rule.type === 'Permission' ? 'bg-green-100' : 
                            rule.type === 'Territory' ? 'bg-orange-100' : 'bg-blue-100'
                          }`}>
                            {rule.type === 'Restriction' ? (
                              <AlertTriangle className="h-3 w-3 text-red-600" />
                            ) : rule.type === 'Permission' ? (
                              <CheckCircle className="h-3 w-3 text-green-600" />
                            ) : rule.type === 'Territory' ? (
                              <Globe className="h-3 w-3 text-orange-600" />
                            ) : (
                              <FileText className="h-3 w-3 text-blue-600" />
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant="outline" className={
                                rule.type === 'Restriction' ? 'border-red-200 text-red-800' :
                                rule.type === 'Permission' ? 'border-green-200 text-green-800' :
                                rule.type === 'Territory' ? 'border-orange-200 text-orange-800' :
                                'border-blue-200 text-blue-800'
                              }>
                                {rule.type}
                              </Badge>
                              <Badge variant="outline" className="border-purple-200 text-purple-800">
                                {rule.category}
                              </Badge>
                              <span className="text-xs text-gray-500">{rule.confidence}% confidence</span>
                              {rule.enforceable && (
                                <Badge className="bg-green-100 text-green-800 text-xs">Enforceable</Badge>
                              )}
                            </div>
                            <p className="text-sm text-gray-700">{rule.rule}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Custom Rule Builder */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <Label className="text-base font-medium">Custom Enforcement Rules</Label>
                  <Button
                    onClick={addCustomRule}
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-1"
                  >
                    <Plus className="h-3 w-3" />
                    Add Rule
                  </Button>
                </div>
                
                {customRules.length > 0 && (
                  <div className="space-y-3 mb-4">
                    {customRules.map((rule: any, index: number) => (
                      <Card key={rule.id} className="border border-gray-200">
                        <CardContent className="p-3">
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                            <Select
                              value={rule.type}
                              onValueChange={(value) => updateCustomRule(rule.id, 'type', value)}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Restriction">Restriction</SelectItem>
                                <SelectItem value="Permission">Permission</SelectItem>
                                <SelectItem value="Requirement">Requirement</SelectItem>
                                <SelectItem value="Territory">Territory</SelectItem>
                              </SelectContent>
                            </Select>
                            <div className="md:col-span-2">
                              <Input
                                value={rule.rule}
                                onChange={(e) => updateCustomRule(rule.id, 'rule', e.target.value)}
                                placeholder="Enter rule description..."
                              />
                            </div>
                            <div className="flex items-center gap-2">
                              <Input
                                type="number"
                                value={rule.priority}
                                onChange={(e) => updateCustomRule(rule.id, 'priority', Number(e.target.value))}
                                placeholder="Priority"
                                className="w-20"
                                min="1"
                              />
                              <Button
                                onClick={() => removeCustomRule(rule.id)}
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

                <Textarea
                  value={data.additionalRules || ''}
                  onChange={(e) => onChange({ ...data, additionalRules: e.target.value })}
                  placeholder="Add additional enforcement rules or clarifications..."
                  rows={3}
                  className="mt-2"
                />
              </div>

              {/* Smart Contract-Style Features */}
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Settings className="h-4 w-4 text-blue-600" />
                    Smart Contract-Style Rule Definition
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-green-500" />
                        <span>Automated License Enforcement</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-green-500" />
                        <span>Real-time Usage Monitoring</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-green-500" />
                        <span>Violation Detection System</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-green-500" />
                        <span>Automated Enforcement Actions</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-green-500" />
                        <span>Legal Document Generation</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-green-500" />
                        <span>Compliance Tracking & Alerts</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>

          {/* Nexus Token Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-indigo-500" />
                IGL Nexus Certificate Preview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gradient-to-r from-indigo-100 via-purple-100 to-blue-100 p-6 rounded-lg border-2 border-indigo-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Nexus Certificate ID</Label>
                    <div className="mt-1 p-3 bg-white rounded border font-mono text-sm break-all">
                      {data.tokenId || generateTokenId()}
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Certificate Type</Label>
                    <div className="mt-1 p-3 bg-white rounded border">
                      <Badge className="bg-indigo-100 text-indigo-800">IGL Nexus Digital Asset</Badge>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Protection Network</Label>
                    <div className="mt-1 p-3 bg-white rounded border">
                      <Badge className="bg-purple-100 text-purple-800">Global Registry</Badge>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Verification Status</Label>
                    <div className="mt-1 p-3 bg-white rounded border">
                      <Badge className="bg-green-100 text-green-800">Cryptographically Verified</Badge>
                    </div>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-white/80 rounded border border-indigo-200">
                  <h4 className="font-semibold text-indigo-800 mb-2">Certificate Features</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-1">
                      <CheckCircle className="h-3 w-3 text-green-500" />
                      <span>Immutable Ownership Record</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckCircle className="h-3 w-3 text-green-500" />
                      <span>Global Recognition</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckCircle className="h-3 w-3 text-green-500" />
                      <span>Smart Rule Enforcement</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckCircle className="h-3 w-3 text-green-500" />
                      <span>Legal Enforceability</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Royalty Configuration */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-green-500" />
                Royalty & Revenue Sharing
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-base font-medium">Creator Royalty Percentage</Label>
                <div className="mt-4 space-y-4">
                  <Slider
                    value={[data.royaltyPercentage]}
                    onValueChange={updateRoyalty}
                    max={15}
                    min={1}
                    step={0.5}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>1%</span>
                    <span className="font-semibold text-lg text-blue-600">
                      {data.royaltyPercentage}%
                    </span>
                    <span>15%</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Payment Schedule</Label>
                  <Select 
                    value={data.paymentSchedule} 
                    onValueChange={(value) => onChange({ ...data, paymentSchedule: value })}
                  >
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Minimum Payout</Label>
                  <Input
                    type="number"
                    value={data.minimumPayout}
                    onChange={(e) => onChange({ ...data, minimumPayout: Number(e.target.value) })}
                    placeholder="50"
                    className="mt-2"
                  />
                </div>
              </div>

              {/* Revenue Calculator */}
              <Card className="bg-gray-50">
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Calculator className="h-4 w-4" />
                    Revenue Calculator
                  </h4>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-sm text-gray-600">Your Share</p>
                      <p className="text-lg font-bold text-green-600">
                        {data.royaltyPercentage}%
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Platform Fee</p>
                      <p className="text-lg font-bold text-gray-600">
                        {data.platformFee}%
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Buyer Pays</p>
                      <p className="text-lg font-bold text-blue-600">
                        {100 - data.royaltyPercentage - data.platformFee}%
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>

          {/* AI Valuation */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-yellow-500" />
                AI Market Valuation with Rule Impact
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {!data.estimatedValue ? (
                <div className="text-center py-8">
                  <div className="p-4 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                    <Zap className="h-10 w-10 text-yellow-600" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Get Enhanced AI Valuation</h3>
                  <p className="text-gray-600 mb-4">
                    Our AI analyzes market trends, quality metrics, creator reputation, and rule complexity to estimate your IP value
                  </p>
                  <Button onClick={mockAIValuation} className="bg-gradient-to-r from-yellow-500 to-orange-500">
                    <Zap className="h-4 w-4 mr-2" />
                    Analyze Market Value
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
                      <CardContent className="p-4 text-center">
                        <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">Estimated Value</p>
                        <p className="text-2xl font-bold text-green-600">
                          ${data.estimatedValue.toLocaleString()}
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
                      <CardContent className="p-4 text-center">
                        <Shield className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">AI Confidence</p>
                        <p className="text-2xl font-bold text-blue-600">
                          {data.aiConfidence}%
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
                      <CardContent className="p-4 text-center">
                        <TrendingUp className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">Market Trend</p>
                        <p className="text-2xl font-bold text-purple-600">+15%</p>
                      </CardContent>
                    </Card>
                  </div>

                  {data.valuationFactors && (
                    <Card className="bg-gray-50">
                      <CardContent className="p-4">
                        <h4 className="font-semibold mb-3">Valuation Factors</h4>
                        <div className="space-y-2">
                          {data.valuationFactors.map((factor: string, index: number) => (
                            <div key={index} className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-sm">{factor}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Enhanced Token Metadata Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5 text-gray-500" />
                Enhanced IGL Nexus Metadata & Rules Record
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm max-h-96 overflow-auto">
                <div className="space-y-1">
                  <div>{"{"}</div>
                  <div className="ml-4">"nexusId": "{data.tokenId}",</div>
                  <div className="ml-4">"title": "{data.title || 'Your IP Title'}",</div>
                  <div className="ml-4">"description": "{data.description?.substring(0, 50) || 'IP Description'}...",</div>
                  <div className="ml-4">"creator": "{data.creatorName}",</div>
                  <div className="ml-4">"royalty": {data.royaltyPercentage},</div>
                  <div className="ml-4">"estimatedValue": {data.estimatedValue || 0},</div>
                  <div className="ml-4">"ruleEnforcement": {data.ruleEnforcementEnabled ? 'true' : 'false'},</div>
                  <div className="ml-4">"autoRuleChecking": {data.autoRuleCheckingEnabled ? 'true' : 'false'},</div>
                  {detectedRules.length > 0 && (
                    <>
                      <div className="ml-4">"detectedRules": [</div>
                      {detectedRules.map((rule: any, index: number) => (
                        <div key={index} className="ml-8">
                          {"{"}"type": "{rule.type}", "rule": "{rule.rule}", "confidence": {rule.confidence}, "category": "{rule.category}", "enforceable": {rule.enforceable ? 'true' : 'false'}{"}"}
                          {index < detectedRules.length - 1 && ","}
                        </div>
                      ))}
                      <div className="ml-4">],</div>
                    </>
                  )}
                  {customRules.length > 0 && (
                    <>
                      <div className="ml-4">"customRules": [</div>
                      {customRules.map((rule: any, index: number) => (
                        <div key={index} className="ml-8">
                          {"{"}"type": "{rule.type}", "rule": "{rule.rule}", "priority": {rule.priority}, "enforceable": {rule.enforceable ? 'true' : 'false'}{"}"}
                          {index < customRules.length - 1 && ","}
                        </div>
                      ))}
                      <div className="ml-4">],</div>
                    </>
                  )}
                  <div className="ml-4">"immutableRules": true,</div>
                  <div className="ml-4">"versionControl": "v1.0",</div>
                  <div className="ml-4">"legalEnforceability": "Global",</div>
                  <div className="ml-4">"complianceTracking": "Active",</div>
                  <div className="ml-4">"timestamp": "{new Date().toISOString()}",</div>
                  <div className="ml-4">"nexusNetwork": "IGL Global Registry",</div>
                  <div className="ml-4">"verificationHash": "0x{Math.random().toString(16).substr(2, 40)}",</div>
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
