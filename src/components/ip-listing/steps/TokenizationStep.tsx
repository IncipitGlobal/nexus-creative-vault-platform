
import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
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
  Globe
} from 'lucide-react';

interface TokenizationStepProps {
  data: any;
  onChange: (data: any) => void;
}

export const TokenizationStep: React.FC<TokenizationStepProps> = ({ data, onChange }) => {
  const generateTokenId = () => {
    const timestamp = Date.now();
    const creatorId = "AC001"; // This would come from user ID
    return `IPT-2024-${creatorId}-${timestamp}`;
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
        'High visual quality',
        'Strong market demand for cyberpunk art',
        'Creator reputation score',
        'Trending category performance'
      ]
    });
  };

  return (
    <div className="space-y-8">
      {/* Tokenization Toggle */}
      <Card className="border-2 border-dashed border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full">
              <Coins className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Enable Tokenization</h3>
              <p className="text-sm font-normal text-gray-600">
                Transform your IP into a blockchain token for enhanced protection and monetization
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-4 bg-white rounded-lg border">
                <Shield className="h-8 w-8 text-green-500" />
                <div>
                  <h4 className="font-semibold">Protected Ownership</h4>
                  <p className="text-sm text-gray-600">Blockchain verification</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-white rounded-lg border">
                <TrendingUp className="h-8 w-8 text-blue-500" />
                <div>
                  <h4 className="font-semibold">Increased Value</h4>
                  <p className="text-sm text-gray-600">Premium pricing potential</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-white rounded-lg border">
                <Globe className="h-8 w-8 text-purple-500" />
                <div>
                  <h4 className="font-semibold">Global Access</h4>
                  <p className="text-sm text-gray-600">Worldwide marketplace</p>
                </div>
              </div>
            </div>
          </CardContent>
        )}
      </Card>

      {data.enableTokenization && (
        <>
          {/* Token Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-purple-500" />
                Token Preview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gradient-to-r from-purple-100 to-blue-100 p-6 rounded-lg border">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Token ID</Label>
                    <div className="mt-1 p-3 bg-white rounded border font-mono text-sm">
                      {data.tokenId || generateTokenId()}
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Token Standard</Label>
                    <div className="mt-1 p-3 bg-white rounded border">
                      <Badge className="bg-purple-100 text-purple-800">ERC-721 NFT</Badge>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Blockchain</Label>
                    <div className="mt-1 p-3 bg-white rounded border">
                      <Badge className="bg-blue-100 text-blue-800">Ethereum</Badge>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Metadata Storage</Label>
                    <div className="mt-1 p-3 bg-white rounded border">
                      <Badge className="bg-green-100 text-green-800">IPFS</Badge>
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
                AI Market Valuation
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {!data.estimatedValue ? (
                <div className="text-center py-8">
                  <div className="p-4 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                    <Zap className="h-10 w-10 text-yellow-600" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Get AI Valuation</h3>
                  <p className="text-gray-600 mb-4">
                    Our AI analyzes market trends, quality metrics, and creator reputation to estimate your IP value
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

          {/* Token Metadata Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5 text-gray-500" />
                Token Metadata Preview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                <div className="space-y-1">
                  <div>{"{"}</div>
                  <div className="ml-4">"name": "{data.title || 'Your IP Title'}",</div>
                  <div className="ml-4">"description": "{data.description?.substring(0, 50) || 'IP Description'}...",</div>
                  <div className="ml-4">"tokenId": "{data.tokenId}",</div>
                  <div className="ml-4">"creator": "{data.creatorName}",</div>
                  <div className="ml-4">"royalty": {data.royaltyPercentage},</div>
                  <div className="ml-4">"estimatedValue": {data.estimatedValue || 0},</div>
                  <div className="ml-4">"timestamp": "{new Date().toISOString()}"</div>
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
