import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Zap, 
  Shield, 
  AlertTriangle, 
  DollarSign, 
  Globe, 
  Settings, 
  Bot,
  BarChart3,
  TrendingUp,
  Users,
  MessageSquare,
  Eye,
  Target
} from 'lucide-react';

interface EnhancedTokenizationStepProps {
  data: any;
  onChange: (data: any) => void;
}

export const EnhancedTokenizationStep: React.FC<EnhancedTokenizationStepProps> = ({ 
  data, 
  onChange 
}) => {
  const updateTokenizationSetting = (setting: string, value: boolean) => {
    onChange({
      ...data,
      tokenizationSettings: {
        ...data.tokenizationSettings,
        [setting]: value,
      },
    });
  };

  const updateBlockchainPreference = (blockchain: string, enabled: boolean) => {
    onChange({
      ...data,
      blockchainPreferences: {
        ...data.blockchainPreferences,
        [blockchain]: enabled,
      },
    });
  };

  const updateSmartContractFeature = (feature: string, enabled: boolean) => {
    onChange({
      ...data,
      smartContractFeatures: {
        ...data.smartContractFeatures,
        [feature]: enabled,
      },
    });
  };

  return (
    <div className="space-y-8">
      {/* Enable Tokenization */}
      <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-blue-600" />
            Enable Tokenization
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="enableTokenization" className="flex items-center gap-2 font-medium">
                <Shield className="h-4 w-4 text-blue-600" />
                Enable Tokenization for this IP
              </Label>
              <p className="text-sm text-gray-600">
                Activate tokenization to secure and manage your IP rights
              </p>
            </div>
            <Switch
              id="enableTokenization"
              checked={data.enableTokenization || false}
              onCheckedChange={(checked) => onChange({ ...data, enableTokenization: checked })}
            />
          </div>

          {data.enableTokenization && (
            <div className="mt-4 p-4 bg-blue-100 rounded-lg border border-blue-200">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-blue-800 mb-2">Tokenization Benefits</h4>
                  <ul className="list-disc list-inside text-sm text-blue-700 leading-relaxed">
                    <li>Enhanced IP protection and rights management</li>
                    <li>Automated royalty distribution</li>
                    <li>Increased liquidity and investment opportunities</li>
                    <li>Transparent and secure transactions</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Blockchain Selection */}
      <Card className="bg-gradient-to-br from-green-50 to-blue-50 border-green-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-green-600" />
            Blockchain Selection
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="flex items-center gap-2 font-medium">
                  <Globe className="h-4 w-4 text-green-600" />
                  Ethereum
                </Label>
                <p className="text-sm text-gray-600">
                  Deploy your IP tokens on the Ethereum blockchain
                </p>
              </div>
              <Switch
                checked={data.blockchainPreferences?.ethereum || false}
                onCheckedChange={(checked) => updateBlockchainPreference('ethereum', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="flex items-center gap-2 font-medium">
                  <Globe className="h-4 w-4 text-blue-600" />
                  Polygon
                </Label>
                <p className="text-sm text-gray-600">
                  Utilize Polygon for faster and cheaper transactions
                </p>
              </div>
              <Switch
                checked={data.blockchainPreferences?.polygon || false}
                onCheckedChange={(checked) => updateBlockchainPreference('polygon', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="flex items-center gap-2 font-medium">
                  <Globe className="h-4 w-4 text-purple-600" />
                  Binance Smart Chain (BSC)
                </Label>
                <p className="text-sm text-gray-600">
                  Opt for BSC for its cost-effectiveness and speed
                </p>
              </div>
              <Switch
                checked={data.blockchainPreferences?.bsc || false}
                onCheckedChange={(checked) => updateBlockchainPreference('bsc', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="flex items-center gap-2 font-medium">
                  <Globe className="h-4 w-4 text-orange-600" />
                  Solana
                </Label>
                <p className="text-sm text-gray-600">
                  Choose Solana for high throughput and scalability
                </p>
              </div>
              <Switch
                checked={data.blockchainPreferences?.solana || false}
                onCheckedChange={(checked) => updateBlockchainPreference('solana', checked)}
              />
            </div>
          </div>

          {(data.blockchainPreferences?.ethereum ||
            data.blockchainPreferences?.polygon ||
            data.blockchainPreferences?.bsc ||
            data.blockchainPreferences?.solana) && (
            <div className="mt-6 p-4 bg-gradient-to-r from-green-100 to-blue-100 rounded-lg border border-green-200">
              <div className="flex items-start gap-3">
                <Shield className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-green-800 mb-2">Blockchain Benefits</h4>
                  <p className="text-sm text-green-700 leading-relaxed">
                    Selecting the right blockchain ensures optimal performance, security, and cost-effectiveness
                    for your IP tokens. Each blockchain offers unique advantages in terms of transaction speed,
                    fees, and ecosystem support.
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Smart Contract Features */}
      <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5 text-yellow-600" />
            Smart Contract Features
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="flex items-center gap-2 font-medium">
                  <DollarSign className="h-4 w-4 text-yellow-600" />
                  Automated Royalty Distribution
                </Label>
                <p className="text-sm text-gray-600">
                  Automatically distribute royalties to IP owners
                </p>
              </div>
              <Switch
                checked={data.smartContractFeatures?.royaltyDistribution || false}
                onCheckedChange={(checked) => updateSmartContractFeature('royaltyDistribution', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="flex items-center gap-2 font-medium">
                  <Globe className="h-4 w-4 text-orange-600" />
                  Global Licensing Management
                </Label>
                <p className="text-sm text-gray-600">
                  Manage licensing agreements across different regions
                </p>
              </div>
              <Switch
                checked={data.smartContractFeatures?.licensingManagement || false}
                onCheckedChange={(checked) => updateSmartContractFeature('licensingManagement', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="flex items-center gap-2 font-medium">
                  <Shield className="h-4 w-4 text-amber-600" />
                  IP Rights Protection
                </Label>
                <p className="text-sm text-gray-600">
                  Protect your IP rights with smart contract enforcement
                </p>
              </div>
              <Switch
                checked={data.smartContractFeatures?.ipRightsProtection || false}
                onCheckedChange={(checked) => updateSmartContractFeature('ipRightsProtection', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="flex items-center gap-2 font-medium">
                  <Settings className="h-4 w-4 text-yellow-700" />
                  Customizable Contract Logic
                </Label>
                <p className="text-sm text-gray-600">
                  Customize the smart contract logic to fit your needs
                </p>
              </div>
              <Switch
                checked={data.smartContractFeatures?.customContractLogic || false}
                onCheckedChange={(checked) => updateSmartContractFeature('customContractLogic', checked)}
              />
            </div>
          </div>

          {(data.smartContractFeatures?.royaltyDistribution ||
            data.smartContractFeatures?.licensingManagement ||
            data.smartContractFeatures?.ipRightsProtection ||
            data.smartContractFeatures?.customContractLogic) && (
            <div className="mt-6 p-4 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-lg border border-yellow-200">
              <div className="flex items-start gap-3">
                <Settings className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-yellow-800 mb-2">Smart Contract Benefits</h4>
                  <p className="text-sm text-yellow-700 leading-relaxed">
                    Smart contracts automate and enforce the terms of your IP agreements, ensuring transparency,
                    security, and efficiency in royalty distribution, licensing management, and IP rights protection.
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Automated Rule Checking */}
      <Card className="bg-gradient-to-br from-red-50 to-orange-50 border-red-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            Automated Rule Checking
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="autoRuleCheckingEnabled" className="flex items-center gap-2 font-medium">
                <AlertTriangle className="h-4 w-4 text-red-600" />
                Enable Automated Rule Checking
              </Label>
              <p className="text-sm text-gray-600">
                Automatically check for licensing violations and unauthorized use
              </p>
            </div>
            <Switch
              id="autoRuleCheckingEnabled"
              checked={data.autoRuleCheckingEnabled || false}
              onCheckedChange={(checked) => onChange({ ...data, autoRuleCheckingEnabled: checked })}
            />
          </div>

          {data.autoRuleCheckingEnabled && (
            <div className="mt-4 p-4 bg-red-100 rounded-lg border border-red-200">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-red-800 mb-2">Rule Checking Benefits</h4>
                  <ul className="list-disc list-inside text-sm text-red-700 leading-relaxed">
                    <li>Proactive detection of IP infringements</li>
                    <li>Automated alerts for licensing violations</li>
                    <li>Reduced legal costs and enforcement efforts</li>
                    <li>Improved IP protection and compliance</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* AI Market Valuation with Rule Impact Calculator */}
      <Card className="bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-purple-600" />
            AI Market Valuation with Rule Impact Calculator
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="aiValuationEnabled" className="flex items-center gap-2 font-medium">
                <Bot className="h-4 w-4 text-purple-600" />
                Enable AI Market Valuation
              </Label>
              <p className="text-sm text-gray-600">
                Use AI to estimate the market value of your IP
              </p>
            </div>
            <Switch
              id="aiValuationEnabled"
              checked={data.aiValuationEnabled || false}
              onCheckedChange={(checked) => onChange({ ...data, aiValuationEnabled: checked })}
            />
          </div>

          {data.aiValuationEnabled && (
            <div className="space-y-4 mt-4 p-4 bg-purple-100 rounded-lg border border-purple-200">
              <div className="flex items-center gap-3">
                <Bot className="h-5 w-5 text-purple-600" />
                <h4 className="font-semibold text-purple-800">AI Valuation Settings</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="valuationAlgorithm" className="text-sm font-medium">
                    Valuation Algorithm
                  </Label>
                  <Select 
                    value={data.valuationAlgorithm || 'advanced'}
                    onValueChange={(value) => onChange({ ...data, valuationAlgorithm: value })}
                  >
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select Algorithm" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="basic">Basic</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                      <SelectItem value="expert">Expert</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="marketConditions" className="text-sm font-medium">
                    Market Conditions
                  </Label>
                  <Input
                    id="marketConditions"
                    type="text"
                    placeholder="e.g., 'Growing demand for digital art'"
                    value={data.marketConditions || ''}
                    onChange={(e) => onChange({ ...data, marketConditions: e.target.value })}
                    className="mt-2"
                  />
                </div>
              </div>
              <div className="flex items-start gap-3 mt-3">
                <Zap className="h-5 w-5 text-purple-600" />
                <div>
                  <h4 className="font-semibold text-purple-800 mb-2">Rule Impact Analysis</h4>
                  <p className="text-sm text-purple-700 leading-relaxed">
                    The AI will analyze how your selected rules and settings impact the potential market value of your IP.
                    Adjust settings to optimize valuation.
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Social Performance Monitoring - Moved below AI Market Valuation */}
      <Card className="bg-gradient-to-br from-pink-50 to-orange-50 border-pink-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-pink-600" />
            Social Performance Monitoring
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="flex items-center gap-2 font-medium">
                  <TrendingUp className="h-4 w-4 text-pink-600" />
                  Social Media Activity Tracking
                </Label>
                <p className="text-sm text-gray-600">
                  Track engagement rates and social media performance
                </p>
              </div>
              <Switch
                checked={data.socialMonitoring?.activityTracking || false}
                onCheckedChange={(checked) => 
                  onChange({
                    ...data,
                    socialMonitoring: {
                      ...data.socialMonitoring,
                      activityTracking: checked
                    }
                  })
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="flex items-center gap-2 font-medium">
                  <MessageSquare className="h-4 w-4 text-orange-600" />
                  Brand Mentions Monitoring
                </Label>
                <p className="text-sm text-gray-600">
                  Monitor mentions of your IP across platforms
                </p>
              </div>
              <Switch
                checked={data.socialMonitoring?.brandMentions || false}
                onCheckedChange={(checked) => 
                  onChange({
                    ...data,
                    socialMonitoring: {
                      ...data.socialMonitoring,
                      brandMentions: checked
                    }
                  })
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="flex items-center gap-2 font-medium">
                  <Eye className="h-4 w-4 text-blue-600" />
                  Press Sentiment Analysis
                </Label>
                <p className="text-sm text-gray-600">
                  Analyze media coverage and sentiment trends
                </p>
              </div>
              <Switch
                checked={data.socialMonitoring?.sentimentAnalysis || false}
                onCheckedChange={(checked) => 
                  onChange({
                    ...data,
                    socialMonitoring: {
                      ...data.socialMonitoring,
                      sentimentAnalysis: checked
                    }
                  })
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="flex items-center gap-2 font-medium">
                  <Users className="h-4 w-4 text-green-600" />
                  Audience Gender Demographics
                </Label>
                <p className="text-sm text-gray-600">
                  Track demographic reach and engagement patterns
                </p>
              </div>
              <Switch
                checked={data.socialMonitoring?.demographics || false}
                onCheckedChange={(checked) => 
                  onChange({
                    ...data,
                    socialMonitoring: {
                      ...data.socialMonitoring,
                      demographics: checked
                    }
                  })
                }
              />
            </div>
          </div>

          {(data.socialMonitoring?.activityTracking || 
            data.socialMonitoring?.brandMentions || 
            data.socialMonitoring?.sentimentAnalysis || 
            data.socialMonitoring?.demographics) && (
            <div className="mt-6 p-4 bg-gradient-to-r from-pink-100 to-orange-100 rounded-lg border border-pink-200">
              <div className="flex items-start gap-3">
                <Target className="h-5 w-5 text-pink-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-pink-800 mb-2">Social Performance Benefits</h4>
                  <p className="text-sm text-pink-700 leading-relaxed">
                    Track how your tokenized IP resonates with audiences, monitor engagement rates, 
                    analyze media coverage sentiment, and understand demographic reach. This data is 
                    essential for IP valuation and making informed licensing decisions.
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Global Anti-Piracy Protection */}
      <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-indigo-600" />
            Global Anti-Piracy Protection
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="antiPiracyEnabled" className="flex items-center gap-2 font-medium">
                <Shield className="h-4 w-4 text-indigo-600" />
                Enable Anti-Piracy Monitoring
              </Label>
              <p className="text-sm text-gray-600">
                Monitor and protect your IP from piracy worldwide
              </p>
            </div>
            <Switch
              id="antiPiracyEnabled"
              checked={data.antiPiracyEnabled || false}
              onCheckedChange={(checked) => onChange({ ...data, antiPiracyEnabled: checked })}
            />
          </div>

          {data.antiPiracyEnabled && (
            <div className="mt-4 p-4 bg-indigo-100 rounded-lg border border-indigo-200">
              <div className="flex items-start gap-3">
                <Shield className="h-5 w-5 text-indigo-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-indigo-800 mb-2">Anti-Piracy Benefits</h4>
                  <ul className="list-disc list-inside text-sm text-indigo-700 leading-relaxed">
                    <li>24/7 monitoring for unauthorized use</li>
                    <li>Automated takedown requests</li>
                    <li>Global coverage and enforcement</li>
                    <li>Increased revenue and IP protection</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Revenue Tracking */}
      <Card className="bg-gradient-to-br from-teal-50 to-green-50 border-teal-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-teal-600" />
            Revenue Tracking
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="revenueTrackingEnabled" className="flex items-center gap-2 font-medium">
                <DollarSign className="h-4 w-4 text-teal-600" />
                Enable Revenue Tracking
              </Label>
              <p className="text-sm text-gray-600">
                Track revenue generated from your tokenized IP
              </p>
            </div>
            <Switch
              id="revenueTrackingEnabled"
              checked={data.revenueTrackingEnabled || false}
              onCheckedChange={(checked) => onChange({ ...data, revenueTrackingEnabled: checked })}
            />
          </div>

          {data.revenueTrackingEnabled && (
            <div className="mt-4 p-4 bg-teal-100 rounded-lg border border-teal-200">
              <div className="flex items-start gap-3">
                <DollarSign className="h-5 w-5 text-teal-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-teal-800 mb-2">Revenue Tracking Benefits</h4>
                  <ul className="list-disc list-inside text-sm text-teal-700 leading-relaxed">
                    <li>Real-time revenue data and analytics</li>
                    <li>Automated royalty calculations</li>
                    <li>Transparent and secure transactions</li>
                    <li>Improved financial planning and reporting</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Advanced Settings */}
      <Card className="bg-gradient-to-br from-gray-50 to-slate-50 border-gray-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5 text-gray-600" />
            Advanced Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="royaltyPercentage" className="text-sm font-medium">
                Royalty Percentage
              </Label>
              <Input
                id="royaltyPercentage"
                type="number"
                placeholder="Enter royalty percentage"
                value={data.royaltyPercentage || ''}
                onChange={(e) => onChange({ ...data, royaltyPercentage: e.target.value })}
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="paymentMethod" className="text-sm font-medium">
                Payment Method
              </Label>
              <Select 
                value={data.paymentMethod || 'stripe'}
                onValueChange={(value) => onChange({ ...data, paymentMethod: value })}
              >
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Select Payment Method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="stripe">Stripe</SelectItem>
                  <SelectItem value="paypal">PayPal</SelectItem>
                  <SelectItem value="crypto">Crypto</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tokenization Summary */}
      <Card className="bg-gradient-to-br from-white to-blue-50 border-blue-100">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-blue-600" />
            Tokenization Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium">Token Name</Label>
              <p className="text-gray-700 mt-1">{data.tokenName || 'Not Set'}</p>
            </div>
            <div>
              <Label className="text-sm font-medium">Token Symbol</Label>
              <p className="text-gray-700 mt-1">{data.tokenSymbol || 'Not Set'}</p>
            </div>
            <div>
              <Label className="text-sm font-medium">Total Supply</Label>
              <p className="text-gray-700 mt-1">{data.totalSupply || 'Not Set'}</p>
            </div>
            <div>
              <Label className="text-sm font-medium">Blockchain</Label>
              <p className="text-gray-700 mt-1">{data.blockchain || 'Not Set'}</p>
            </div>
          </div>
          <Separator className="my-4" />
          <p className="text-sm text-gray-600">
            Review the settings above to ensure accuracy before proceeding with tokenization.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};
