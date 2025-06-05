
import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  DollarSign, Star, Crown, Plus, X, Zap, TrendingUp, Globe, 
  Calculator, Target, AlertTriangle, Info, Users, Building2, Heart, CheckCircle, HelpCircle, CreditCard, Wallet, MapPin, Lightbulb
} from 'lucide-react';
import { MonetizationPlatforms } from '../MonetizationPlatforms';

interface DynamicPricingStepProps {
  data: any;
  onChange: (data: any) => void;
}

export const DynamicPricingStep: React.FC<DynamicPricingStepProps> = ({ data, onChange }) => {
  const [newTierName, setNewTierName] = useState('');

  const predefinedTiers = [
    {
      name: 'Basic Personal',
      description: 'For personal, non-commercial use',
      icon: Heart,
      color: 'bg-blue-100 text-blue-800 border-blue-200',
      features: ['Personal use only', 'No commercial rights', 'Basic attribution required']
    },
    {
      name: 'Standard Commercial',
      description: 'For small businesses and startups',
      icon: Building2,
      color: 'bg-green-100 text-green-800 border-green-200',
      features: ['Commercial use allowed', 'Up to 10,000 units', 'Standard licensing terms']
    },
    {
      name: 'Extended Enterprise',
      description: 'For large-scale commercial use',
      icon: TrendingUp,
      color: 'bg-purple-100 text-purple-800 border-purple-200',
      features: ['Unlimited commercial use', 'Resale rights included', 'Priority support']
    },
    {
      name: 'Creative Commons',
      description: 'Open licensing with attribution',
      icon: Users,
      color: 'bg-orange-100 text-orange-800 border-orange-200',
      features: ['Attribution required', 'Share-alike terms', 'Non-commercial use']
    }
  ];

  const licenseTiers = data.licenseTiers || [];
  const maxTiers = 4;

  const addPredefinedTier = (tier: any) => {
    if (licenseTiers.length >= maxTiers) return;
    
    const newTier = {
      id: Date.now().toString(),
      name: tier.name,
      description: tier.description,
      price: 0,
      features: [...tier.features],
      territories: data.territorySettings?.globalLicense ? ['Global'] : (data.territorySettings?.selectedCountries || []),
      isPredefined: true
    };

    onChange({
      ...data,
      licenseTiers: [...licenseTiers, newTier]
    });
  };

  const addCustomTier = () => {
    if (!newTierName.trim() || licenseTiers.length >= maxTiers) return;
    
    const newTier = {
      id: Date.now().toString(),
      name: newTierName,
      description: '',
      price: 0,
      features: [],
      territories: data.territorySettings?.globalLicense ? ['Global'] : (data.territorySettings?.selectedCountries || []),
      isPredefined: false
    };

    onChange({
      ...data,
      licenseTiers: [...licenseTiers, newTier]
    });
    
    setNewTierName('');
  };

  const removeTier = (tierId: string) => {
    const updatedTiers = licenseTiers.filter((tier: any) => tier.id !== tierId);
    onChange({
      ...data,
      licenseTiers: updatedTiers
    });
  };

  const updateTier = (tierId: string, field: string, value: any) => {
    const updatedTiers = licenseTiers.map((tier: any) => 
      tier.id === tierId ? { ...tier, [field]: value } : tier
    );
    onChange({
      ...data,
      licenseTiers: updatedTiers
    });
  };

  const addFeatureToTier = (tierId: string, feature: string) => {
    if (!feature.trim()) return;
    
    const tier = licenseTiers.find((t: any) => t.id === tierId);
    if (tier?.features?.length >= 6) return; // Limit to 6 features
    
    const updatedTiers = licenseTiers.map((tier: any) => 
      tier.id === tierId 
        ? { ...tier, features: [...(tier.features || []), feature] }
        : tier
    );
    onChange({
      ...data,
      licenseTiers: updatedTiers
    });
  };

  const removeFeatureFromTier = (tierId: string, featureIndex: number) => {
    const updatedTiers = licenseTiers.map((tier: any) => 
      tier.id === tierId 
        ? { ...tier, features: tier.features.filter((_: string, i: number) => i !== featureIndex) }
        : tier
    );
    onChange({
      ...data,
      licenseTiers: updatedTiers
    });
  };

  return (
    <div className="space-y-8">
      {/* Licensing Tier Configuration Header */}
      <Card className="border-2 border-dashed border-purple-200 bg-gradient-to-r from-purple-50 via-blue-50 to-indigo-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-500 rounded-full">
              <DollarSign className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Licensing Tier Configuration
              </h3>
              <p className="text-sm font-normal text-gray-600">
                Create up to {maxTiers} licensing tiers with territory-based pricing
              </p>
            </div>
          </CardTitle>
        </CardHeader>
      </Card>

      {/* Connect Monetization Platforms */}
      <MonetizationPlatforms data={data} onChange={onChange} />

      {/* Tier Limit Warning */}
      {licenseTiers.length >= maxTiers && (
        <Card className="bg-amber-50 border-amber-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
              <div>
                <h4 className="font-semibold text-amber-800">Maximum Tiers Reached</h4>
                <p className="text-sm text-amber-700">
                  You've reached the maximum of {maxTiers} licensing tiers. Remove a tier to add a new one.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Predefined Tier Selection */}
      {licenseTiers.length < maxTiers && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5 text-yellow-600" />
              Quick Tier Selection
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Choose from common licensing models or create your own custom tier.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {predefinedTiers.map((tier) => {
                const Icon = tier.icon;
                const isAlreadyAdded = licenseTiers.some((lt: any) => lt.name === tier.name);
                
                return (
                  <Card 
                    key={tier.name}
                    className={`cursor-pointer transition-all hover:shadow-md border-2 ${tier.color} ${
                      isAlreadyAdded ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-lg'
                    }`}
                    onClick={() => !isAlreadyAdded && addPredefinedTier(tier)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg bg-white border-2 ${tier.color.split(' ').slice(2).join(' ')}`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-sm">{tier.name}</h4>
                          <p className="text-xs text-gray-600 mb-2">{tier.description}</p>
                          <div className="space-y-1">
                            {tier.features.slice(0, 2).map((feature, idx) => (
                              <div key={idx} className="text-xs text-gray-500 flex items-center gap-1">
                                <CheckCircle className="w-3 h-3 text-green-500" />
                                {feature}
                              </div>
                            ))}
                          </div>
                        </div>
                        {isAlreadyAdded && (
                          <Badge variant="secondary" className="text-xs">Added</Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Custom Tier Creation */}
      {licenseTiers.length < maxTiers && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5 text-green-600" />
              Create Custom Tier
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <Input
                value={newTierName}
                onChange={(e) => setNewTierName(e.target.value)}
                placeholder="Enter custom tier name..."
                className="flex-1"
                onKeyPress={(e) => e.key === 'Enter' && addCustomTier()}
              />
              <Button 
                onClick={addCustomTier}
                disabled={!newTierName.trim() || licenseTiers.length >= maxTiers}
                className="bg-green-600 hover:bg-green-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Tier
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Configured Tiers */}
      {licenseTiers.length > 0 && (
        <div className="space-y-6">
          <h3 className="text-lg font-semibold">Configured Licensing Tiers ({licenseTiers.length}/{maxTiers})</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {licenseTiers.map((tier: any, index: number) => (
              <TierConfigCard 
                key={tier.id}
                tier={tier}
                index={index}
                onUpdate={updateTier}
                onRemove={removeTier}
                onAddFeature={addFeatureToTier}
                onRemoveFeature={removeFeatureFromTier}
                territories={data.territorySettings?.globalLicense ? ['Global'] : (data.territorySettings?.selectedCountries || [])}
                zones={data.territorySettings?.selectedRegions || []}
              />
            ))}
          </div>
        </div>
      )}

      {/* Territory-Based Pricing Engine - NEW */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-blue-600" />
            Territory-Based Pricing Engine
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 bg-blue-100 rounded-lg border border-blue-200">
            <div className="flex items-start gap-2">
              <Lightbulb className="h-5 w-5 text-blue-600 mt-1" />
              <div>
                <h4 className="font-semibold text-blue-800 mb-2">Smart Territory Pricing</h4>
                <p className="text-sm text-blue-700 mb-3">
                  Use our advanced pricing engine to set optimal licensing fees based on regional economic factors, 
                  legal enforcement strength, and market demand. This helps maximize revenue while ensuring competitive pricing.
                </p>
                <div className="space-y-2 text-xs text-blue-600">
                  <div className="flex items-center gap-2">
                    <Target className="h-3 w-3" />
                    <span><strong>Premium Markets:</strong> USA, Germany, Japan - Higher pricing for strong IP protection</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="h-3 w-3" />
                    <span><strong>Emerging Markets:</strong> Brazil, India, Mexico - Competitive pricing for market penetration</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calculator className="h-3 w-3" />
                    <span><strong>Auto-Adjustment:</strong> Prices update based on currency fluctuations and market conditions</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <Label className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-yellow-500" />
                Enable Territory-Based Pricing
              </Label>
              <Switch
                checked={data.territoryPricingEnabled}
                onCheckedChange={(enabled) => onChange({ 
                  ...data, 
                  territoryPricingEnabled: enabled 
                })}
              />
              <p className="text-xs text-gray-500">
                Automatically adjust pricing based on territory economic factors
              </p>
            </div>

            <div className="space-y-3">
              <Label>Pricing Strategy</Label>
              <Select
                value={data.territoryPricingStrategy || 'balanced'}
                onValueChange={(value) => onChange({ 
                  ...data, 
                  territoryPricingStrategy: value 
                })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select strategy" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="aggressive">Aggressive (Premium pricing)</SelectItem>
                  <SelectItem value="balanced">Balanced (Market-based)</SelectItem>
                  <SelectItem value="penetration">Penetration (Competitive pricing)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {data.territoryPricingEnabled && (
            <Card className="bg-white border border-gray-200">
              <CardContent className="p-4">
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Calculator className="h-4 w-4 text-green-500" />
                  Territory Pricing Suggestions
                </h4>
                <div className="space-y-2">
                  {[
                    { region: 'North America', multiplier: '1.2x', reasoning: 'Strong IP protection, high demand' },
                    { region: 'Western Europe', multiplier: '1.15x', reasoning: 'Mature market, good enforcement' },
                    { region: 'Asia-Pacific', multiplier: '0.9x', reasoning: 'Growing market, competitive landscape' },
                    { region: 'Latin America', multiplier: '0.8x', reasoning: 'Emerging market, price-sensitive' }
                  ].map((suggestion, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <div>
                        <span className="font-medium text-sm">{suggestion.region}</span>
                        <p className="text-xs text-gray-600">{suggestion.reasoning}</p>
                      </div>
                      <Badge variant="outline" className="bg-green-50 text-green-700">
                        {suggestion.multiplier}
                      </Badge>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-3">
                  💡 <strong>Tip:</strong> Use these multipliers in your licensing tiers to optimize revenue per territory. 
                  The engine considers GDP, IP law strength, and market competition.
                </p>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>

      {/* Royalty & Revenue Sharing */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-green-600" />
            Royalty & Revenue Sharing
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="royaltyPercentage">Royalty Percentage (%)</Label>
                <Input
                  id="royaltyPercentage"
                  type="number"
                  min="0"
                  max="100"
                  value={data.royaltyPercentage || 10}
                  onChange={(e) => onChange({ ...data, royaltyPercentage: Number(e.target.value) })}
                  className="mt-1"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Percentage of secondary sales you'll receive
                </p>
              </div>
              
              <div>
                <Label htmlFor="minimumPayout">Minimum Payout (USD)</Label>
                <Input
                  id="minimumPayout"
                  type="number"
                  min="0"
                  value={data.minimumPayout || 50}
                  onChange={(e) => onChange({ ...data, minimumPayout: Number(e.target.value) })}
                  className="mt-1"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="paymentSchedule">Payment Schedule</Label>
                <Select 
                  value={data.paymentSchedule || 'monthly'} 
                  onValueChange={(value) => onChange({ ...data, paymentSchedule: value })}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="immediate">Immediate</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Platform Fee</Label>
                <div className="mt-1 p-3 bg-gray-100 rounded border">
                  <span className="font-medium">{data.platformFee || 5}%</span>
                  <span className="text-sm text-gray-600 ml-2">Standard platform fee</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Method for Royalties & Secondary Sales - moved from step 4 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-blue-600" />
            Payment Method for Royalties & Secondary Sales
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-gray-600">
            Configure how you want to receive royalty payments and secondary sales revenue.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <Label className="text-base font-semibold">Primary Payment Method</Label>
              <Select
                value={data.primaryPaymentMethod || 'crypto'}
                onValueChange={(value) => onChange({ ...data, primaryPaymentMethod: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select payment method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="crypto">Cryptocurrency Wallet</SelectItem>
                  <SelectItem value="bank">Bank Transfer</SelectItem>
                  <SelectItem value="paypal">PayPal</SelectItem>
                  <SelectItem value="stripe">Stripe Connect</SelectItem>
                </SelectContent>
              </Select>

              {/* Primary Payment Method Account Details */}
              {data.primaryPaymentMethod === 'stripe' && (
                <div className="space-y-3">
                  <Label className="text-sm">Stripe Account ID</Label>
                  <Input
                    value={data.primaryStripeAccount || ''}
                    onChange={(e) => onChange({ ...data, primaryStripeAccount: e.target.value })}
                    placeholder="acct_1234567890"
                    className="font-mono"
                  />
                </div>
              )}

              {data.primaryPaymentMethod === 'bank' && (
                <div className="space-y-3">
                  <div>
                    <Label className="text-sm">Bank Account Number</Label>
                    <Input
                      value={data.primaryBankAccount || ''}
                      onChange={(e) => onChange({ ...data, primaryBankAccount: e.target.value })}
                      placeholder="Account number"
                    />
                  </div>
                  <div>
                    <Label className="text-sm">Routing Number</Label>
                    <Input
                      value={data.primaryBankRouting || ''}
                      onChange={(e) => onChange({ ...data, primaryBankRouting: e.target.value })}
                      placeholder="Routing number"
                    />
                  </div>
                  <div>
                    <Label className="text-sm">Bank Name</Label>
                    <Input
                      value={data.primaryBankName || ''}
                      onChange={(e) => onChange({ ...data, primaryBankName: e.target.value })}
                      placeholder="Bank name"
                    />
                  </div>
                </div>
              )}

              {data.primaryPaymentMethod === 'paypal' && (
                <div className="space-y-3">
                  <Label className="text-sm">PayPal Email</Label>
                  <Input
                    type="email"
                    value={data.primaryPaypalEmail || ''}
                    onChange={(e) => onChange({ ...data, primaryPaypalEmail: e.target.value })}
                    placeholder="your-paypal@email.com"
                  />
                </div>
              )}
            </div>

            <div className="space-y-4">
              <Label className="text-base font-semibold">Backup Payment Method</Label>
              <Select
                value={data.backupPaymentMethod || 'bank'}
                onValueChange={(value) => onChange({ ...data, backupPaymentMethod: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select backup method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bank">Bank Transfer</SelectItem>
                  <SelectItem value="paypal">PayPal</SelectItem>
                  <SelectItem value="crypto">Cryptocurrency Wallet</SelectItem>
                  <SelectItem value="stripe">Stripe Connect</SelectItem>
                </SelectContent>
              </Select>

              {/* Backup Payment Method Account Details */}
              {data.backupPaymentMethod === 'stripe' && (
                <div className="space-y-3">
                  <Label className="text-sm">Stripe Account ID</Label>
                  <Input
                    value={data.backupStripeAccount || ''}
                    onChange={(e) => onChange({ ...data, backupStripeAccount: e.target.value })}
                    placeholder="acct_1234567890"
                    className="font-mono"
                  />
                </div>
              )}

              {data.backupPaymentMethod === 'bank' && (
                <div className="space-y-3">
                  <div>
                    <Label className="text-sm">Bank Account Number</Label>
                    <Input
                      value={data.backupBankAccount || ''}
                      onChange={(e) => onChange({ ...data, backupBankAccount: e.target.value })}
                      placeholder="Account number"
                    />
                  </div>
                  <div>
                    <Label className="text-sm">Routing Number</Label>
                    <Input
                      value={data.backupBankRouting || ''}
                      onChange={(e) => onChange({ ...data, backupBankRouting: e.target.value })}
                      placeholder="Routing number"
                    />
                  </div>
                  <div>
                    <Label className="text-sm">Bank Name</Label>
                    <Input
                      value={data.backupBankName || ''}
                      onChange={(e) => onChange({ ...data, backupBankName: e.target.value })}
                      placeholder="Bank name"
                    />
                  </div>
                </div>
              )}

              {data.backupPaymentMethod === 'paypal' && (
                <div className="space-y-3">
                  <Label className="text-sm">PayPal Email</Label>
                  <Input
                    type="email"
                    value={data.backupPaypalEmail || ''}
                    onChange={(e) => onChange({ ...data, backupPaypalEmail: e.target.value })}
                    placeholder="your-paypal@email.com"
                  />
                </div>
              )}
            </div>
          </div>

          {data.primaryPaymentMethod === 'crypto' && (
            <Card className="bg-purple-50 border-purple-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Wallet className="h-5 w-5 text-purple-600" />
                  <Label className="font-semibold">Cryptocurrency Wallet Configuration</Label>
                </div>
                <div className="space-y-3">
                  <div>
                    <Label className="text-sm">Wallet Address</Label>
                    <Input
                      value={data.cryptoWalletAddress || ''}
                      onChange={(e) => onChange({ ...data, cryptoWalletAddress: e.target.value })}
                      placeholder="0x1234...abcd"
                      className="font-mono"
                    />
                  </div>
                  <div>
                    <Label className="text-sm">Preferred Cryptocurrency</Label>
                    <Select
                      value={data.preferredCrypto || 'eth'}
                      onValueChange={(value) => onChange({ ...data, preferredCrypto: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="eth">Ethereum (ETH)</SelectItem>
                        <SelectItem value="usdc">USD Coin (USDC)</SelectItem>
                        <SelectItem value="usdt">Tether (USDT)</SelectItem>
                        <SelectItem value="btc">Bitcoin (BTC)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="h-5 w-5 text-green-600" />
                <span className="font-semibold text-green-800">Automatic Payouts</span>
              </div>
              <p className="text-sm text-green-700 mb-3">
                Receive royalties automatically when threshold is met
              </p>
              <div className="flex items-center justify-between">
                <span className="text-sm">Enable Auto-Payouts</span>
                <Switch
                  checked={data.autoPayoutsEnabled}
                  onCheckedChange={(enabled) => onChange({ ...data, autoPayoutsEnabled: enabled })}
                />
              </div>
            </div>

            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center gap-2 mb-2">
                <Target className="h-5 w-5 text-blue-600" />
                <span className="font-semibold text-blue-800">Minimum Payout</span>
              </div>
              <p className="text-sm text-blue-700 mb-3">
                Set minimum amount before payout is triggered
              </p>
              <Input
                type="number"
                value={data.minimumPayout || 100}
                onChange={(e) => onChange({ ...data, minimumPayout: parseInt(e.target.value) || 100 })}
                placeholder="100"
                className="text-sm"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

// Tier Configuration Card Component
interface TierConfigCardProps {
  tier: any;
  index: number;
  onUpdate: (tierId: string, field: string, value: any) => void;
  onRemove: (tierId: string) => void;
  onAddFeature: (tierId: string, feature: string) => void;
  onRemoveFeature: (tierId: string, featureIndex: number) => void;
  territories: string[];
  zones: string[];
}

const TierConfigCard: React.FC<TierConfigCardProps> = ({
  tier,
  index,
  onUpdate,
  onRemove,
  onAddFeature,
  onRemoveFeature,
  territories,
  zones
}) => {
  const [newFeature, setNewFeature] = useState('');
  const maxFeatures = 6;

  const handleAddFeature = () => {
    if (newFeature.trim() && tier.features.length < maxFeatures) {
      onAddFeature(tier.id, newFeature);
      setNewFeature('');
    }
  };

  const tierIcons = [Heart, Building2, TrendingUp, Crown];
  const TierIcon = tierIcons[index % tierIcons.length];

  const featureGuidelines = [
    "Keep features clear and specific",
    "Include usage limitations or permissions",
    "Mention territory or geographic restrictions",
    "Specify attribution requirements",
    "Detail commercial vs non-commercial rights",
    "Include resale or modification rights"
  ];

  return (
    <Card className="relative border-2 hover:shadow-lg transition-shadow">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TierIcon className="h-5 w-5 text-purple-600" />
            <div>
              <Input
                value={tier.name}
                onChange={(e) => onUpdate(tier.id, 'name', e.target.value)}
                className="font-semibold text-lg border-none p-0 bg-transparent"
                placeholder="Tier name"
              />
              {tier.isPredefined && (
                <Badge variant="outline" className="text-xs mt-1">Predefined</Badge>
              )}
            </div>
          </div>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => onRemove(tier.id)}
            className="text-red-500 hover:text-red-700"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div>
          <Label>Description</Label>
          <Textarea
            value={tier.description}
            onChange={(e) => onUpdate(tier.id, 'description', e.target.value)}
            placeholder="Describe this licensing tier..."
            className="mt-1"
            rows={2}
          />
        </div>

        <div>
          <Label>Price (USD)</Label>
          <Input
            type="number"
            min="0"
            value={tier.price}
            onChange={(e) => onUpdate(tier.id, 'price', Number(e.target.value))}
            className="mt-1"
          />
        </div>

        <div>
          <div className="flex items-center gap-2 mb-2">
            <Label>Features ({tier.features?.length || 0}/{maxFeatures})</Label>
            <div className="group relative">
              <HelpCircle className="h-4 w-4 text-gray-400 cursor-help" />
              <div className="absolute bottom-6 left-0 bg-gray-900 text-white text-xs rounded p-2 opacity-0 group-hover:opacity-100 transition-opacity w-64 z-10">
                <strong>Feature Guidelines:</strong>
                <ul className="mt-1 space-y-1">
                  {featureGuidelines.slice(0, 3).map((guideline, idx) => (
                    <li key={idx} className="flex items-start gap-1">
                      <span className="text-green-400">•</span>
                      {guideline}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            {tier.features?.map((feature: string, featureIndex: number) => (
              <div key={featureIndex} className="flex items-center gap-2 p-2 bg-gray-50 rounded border">
                <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                <span className="flex-1 text-sm">{feature}</span>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onRemoveFeature(tier.id, featureIndex)}
                  className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            ))}
            {tier.features?.length < maxFeatures && (
              <div className="flex gap-2">
                <Input
                  value={newFeature}
                  onChange={(e) => setNewFeature(e.target.value)}
                  placeholder="Add feature..."
                  className="text-sm"
                  onKeyPress={(e) => e.key === 'Enter' && handleAddFeature()}
                />
                <Button 
                  size="sm" 
                  onClick={handleAddFeature} 
                  disabled={!newFeature.trim() || tier.features?.length >= maxFeatures}
                >
                  <Plus className="h-3 w-3" />
                </Button>
              </div>
            )}
            {tier.features?.length >= maxFeatures && (
              <p className="text-xs text-amber-600 flex items-center gap-1">
                <Info className="h-3 w-3" />
                Maximum {maxFeatures} features reached
              </p>
            )}
          </div>
        </div>

        <div>
          <Label>Available Territories</Label>
          <div className="mt-2 p-3 bg-gray-50 rounded border">
            <div className="space-y-2">
              {zones.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-gray-700 mb-1">Geographic Zones:</p>
                  <div className="flex flex-wrap gap-1">
                    {zones.slice(0, 2).map((zone, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs bg-blue-50 text-blue-700">
                        <Globe className="h-3 w-3 mr-1" />
                        {zone}
                      </Badge>
                    ))}
                    {zones.length > 2 && (
                      <Badge variant="outline" className="text-xs">
                        +{zones.length - 2} more zones
                      </Badge>
                    )}
                  </div>
                </div>
              )}
              {territories.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-gray-700 mb-1">Countries:</p>
                  <div className="flex flex-wrap gap-1">
                    {territories.slice(0, 3).map((territory, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {territory}
                      </Badge>
                    ))}
                    {territories.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{territories.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>
              )}
              {zones.length === 0 && territories.length === 0 && (
                <span className="text-sm text-gray-500">No territories selected</span>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
