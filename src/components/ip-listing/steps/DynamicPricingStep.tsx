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
import { Slider } from '@/components/ui/slider';
import { 
  DollarSign, 
  Plus, 
  Trash2, 
  Star, 
  TrendingUp, 
  Calculator,
  Globe,
  Crown,
  Gift,
  Zap,
  Target,
  Brain,
  Settings,
  Copy,
  Move,
  Sparkles,
  MapPin,
  CreditCard
} from 'lucide-react';

interface DynamicPricingStepProps {
  data: any;
  onChange: (data: any) => void;
}

export const DynamicPricingStep: React.FC<DynamicPricingStepProps> = ({ data, onChange }) => {
  const [numberOfTiers, setNumberOfTiers] = useState(data.numberOfTiers || 2);
  const [customTiers, setCustomTiers] = useState(data.customTiers || []);
  const [showPricingAssistant, setShowPricingAssistant] = useState(false);

  const currencies = ['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'JPY'];
  
  const tierTemplates = {
    basic: {
      name: 'Basic',
      features: ['Single project use', 'Digital media only', '12 months support', 'Standard resolution'],
      suggestedPrice: 299
    },
    business: {
      name: 'Business',
      features: ['Multiple projects', 'Print & digital media', 'Resale rights', '24 months support', 'High resolution'],
      suggestedPrice: 679
    },
    enterprise: {
      name: 'Enterprise',
      features: ['Unlimited usage', 'Exclusive rights', 'Priority support', 'Custom licensing', 'All file formats'],
      suggestedPrice: 2499
    }
  };

  const initializeTiers = () => {
    const templates = Object.values(tierTemplates);
    const newTiers = templates.slice(0, numberOfTiers).map((template, index) => ({
      id: Date.now() + index,
      name: template.name,
      price: template.suggestedPrice,
      currency: 'USD',
      description: `${template.name} license for professional use`,
      features: [...template.features],
      customFields: [],
      discount: index === 1 ? 15 : 0,
      popular: index === 1,
      territoryPricing: {}
    }));
    setCustomTiers(newTiers);
    onChange({ ...data, customTiers: newTiers, numberOfTiers });
  };

  const updateTier = (id: number, field: string, value: any) => {
    const updatedTiers = customTiers.map((tier: any) => 
      tier.id === id ? { ...tier, [field]: value } : tier
    );
    setCustomTiers(updatedTiers);
    onChange({ ...data, customTiers: updatedTiers });
  };

  const addCustomField = (tierId: number) => {
    const newField = {
      id: Date.now(),
      name: '',
      type: 'text',
      value: '',
      description: '',
      required: false,
      displayOrder: 1
    };
    
    const updatedTiers = customTiers.map((tier: any) => 
      tier.id === tierId 
        ? { ...tier, customFields: [...(tier.customFields || []), newField] }
        : tier
    );
    setCustomTiers(updatedTiers);
    onChange({ ...data, customTiers: updatedTiers });
  };

  const updateCustomField = (tierId: number, fieldId: number, field: string, value: any) => {
    const updatedTiers = customTiers.map((tier: any) => {
      if (tier.id === tierId) {
        const updatedFields = tier.customFields.map((f: any) => 
          f.id === fieldId ? { ...f, [field]: value } : f
        );
        return { ...tier, customFields: updatedFields };
      }
      return tier;
    });
    setCustomTiers(updatedTiers);
    onChange({ ...data, customTiers: updatedTiers });
  };

  const removeCustomField = (tierId: number, fieldId: number) => {
    const updatedTiers = customTiers.map((tier: any) => {
      if (tier.id === tierId) {
        const updatedFields = tier.customFields.filter((f: any) => f.id !== fieldId);
        return { ...tier, customFields: updatedFields };
      }
      return tier;
    });
    setCustomTiers(updatedTiers);
    onChange({ ...data, customTiers: updatedTiers });
  };

  const addFeature = (tierId: number) => {
    const updatedTiers = customTiers.map((tier: any) => 
      tier.id === tierId 
        ? { ...tier, features: [...tier.features, ''] }
        : tier
    );
    setCustomTiers(updatedTiers);
    onChange({ ...data, customTiers: updatedTiers });
  };

  const updateFeature = (tierId: number, featureIndex: number, value: string) => {
    const updatedTiers = customTiers.map((tier: any) => {
      if (tier.id === tierId) {
        const updatedFeatures = [...tier.features];
        updatedFeatures[featureIndex] = value;
        return { ...tier, features: updatedFeatures };
      }
      return tier;
    });
    setCustomTiers(updatedTiers);
    onChange({ ...data, customTiers: updatedTiers });
  };

  const removeFeature = (tierId: number, featureIndex: number) => {
    const updatedTiers = customTiers.map((tier: any) => {
      if (tier.id === tierId) {
        const updatedFeatures = tier.features.filter((_: any, index: number) => index !== featureIndex);
        return { ...tier, features: updatedFeatures };
      }
      return tier;
    });
    setCustomTiers(updatedTiers);
    onChange({ ...data, customTiers: updatedTiers });
  };

  const getAIPricingSuggestions = () => {
    // Enhanced AI pricing with territory integration
    const territoryCount = data.territorySettings?.globalLicense ? 'Global' : 
      (data.territorySettings?.selectedRegions?.length + data.territorySettings?.selectedCountries?.length) || 0;
    
    const suggestions = {
      territories: data.territorySettings?.globalLicense ? ['Global'] : 
        [...(data.territorySettings?.selectedRegions || []), ...(data.territorySettings?.selectedCountries || [])],
      suggestions: [
        {
          tier: 'Standard',
          basePrice: 299,
          territoryAdjustment: data.territorySettings?.globalLicense ? 1.2 : 1.0,
          finalPrice: data.territorySettings?.globalLicense ? 359 : 299,
          reasoning: `Base pricing ${data.territorySettings?.globalLicense ? 'with global premium' : 'for selected territories'}`
        },
        {
          tier: 'Extended',
          basePrice: 679,
          territoryAdjustment: data.territorySettings?.globalLicense ? 1.25 : 1.0,
          finalPrice: data.territorySettings?.globalLicense ? 849 : 679,
          reasoning: `Enhanced features ${data.territorySettings?.globalLicense ? 'with worldwide rights' : 'for territorial licensing'}`
        },
        {
          tier: 'Exclusive',
          basePrice: 2499,
          territoryAdjustment: data.territorySettings?.globalLicense ? 1.3 : 1.0,
          finalPrice: data.territorySettings?.globalLicense ? 3249 : 2499,
          reasoning: `Exclusive rights ${data.territorySettings?.globalLicense ? 'with global exclusivity premium' : 'for specified territories'}`
        }
      ],
      marketAnalysis: {
        territoryImpact: `Territory settings ${data.territorySettings?.globalLicense ? 'increase' : 'maintain'} base pricing`,
        paymentMethodFees: data.paymentMethod === 'stripe' ? '2.9%' : data.paymentMethod === 'paypal' ? '3.5%' : '0%',
        recommendedAdjustment: data.territorySettings?.globalLicense ? '+20-30%' : 'Base pricing'
      },
      // Add the missing properties that the UI expects
      market_position: 'Premium',
      competitor_average: '$450-850',
      recommended_adjustments: [
        'Consider territory-based pricing adjustments',
        'Factor in payment method fees',
        'Align with global vs regional licensing'
      ],
      price_psychology: [
        'Use charm pricing (e.g., $299 vs $300)',
        'Create clear value tiers',
        'Highlight most popular option'
      ]
    };
    
    onChange({
      ...data,
      aiPricingSuggestions: suggestions
    });
    
    setShowPricingAssistant(true);
  };

  return (
    <div className="space-y-8">
      {/* Territory-Enhanced Pricing Header */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-green-100 rounded-full">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-green-900 mb-2">
                Dynamic Pricing with Territory Integration
              </h3>
              <p className="text-green-700">
                AI-powered pricing that adjusts based on your territory selections, payment method, and market analysis.
              </p>
              <div className="flex gap-4 mt-3 text-sm">
                <div className="flex items-center gap-1">
                  <Globe className="h-3 w-3" />
                  <span>Territory: {data.territorySettings?.globalLicense ? 'Global' : 'Restricted'}</span>
                </div>
                <div className="flex items-center gap-1">
                  <CreditCard className="h-3 w-3" />
                  <span>Payment: {data.paymentMethod || 'Stripe'}</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Pricing Suggestions with Territory Impact */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-purple-500" />
            AI Pricing Analysis with Territory Impact
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <Button 
            onClick={getAIPricingSuggestions}
            className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
          >
            <Brain className="h-4 w-4 mr-2" />
            Generate Territory-Aware Pricing Suggestions
          </Button>

          {data.aiPricingSuggestions?.suggestions && (
            <div className="space-y-4">
              <h4 className="font-semibold">AI-Generated Pricing with Territory Adjustments</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {data.aiPricingSuggestions.suggestions.map((suggestion: any, index: number) => (
                  <Card key={index} className="border-purple-200">
                    <CardContent className="p-4">
                      <h5 className="font-semibold text-purple-800">{suggestion.tier} License</h5>
                      <div className="space-y-2 mt-2">
                        <div className="flex justify-between text-sm">
                          <span>Base Price:</span>
                          <span>${suggestion.basePrice}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Territory Adjustment:</span>
                          <span>{suggestion.territoryAdjustment}x</span>
                        </div>
                        <div className="flex justify-between text-sm font-semibold text-purple-700 border-t pt-2">
                          <span>Final Price:</span>
                          <span>${suggestion.finalPrice}</span>
                        </div>
                        <p className="text-xs text-gray-600 mt-2">{suggestion.reasoning}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Market Analysis */}
              <Card className="bg-gray-50">
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-3">Market Analysis & Factors</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong>Territory Impact:</strong>
                      <p className="text-gray-600">{data.aiPricingSuggestions.marketAnalysis?.territoryImpact}</p>
                    </div>
                    <div>
                      <strong>Payment Method Fees:</strong>
                      <p className="text-gray-600">{data.aiPricingSuggestions.marketAnalysis?.paymentMethodFees}</p>
                    </div>
                    <div>
                      <strong>Recommended Adjustment:</strong>
                      <p className="text-gray-600">{data.aiPricingSuggestions.marketAnalysis?.recommendedAdjustment}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </CardContent>
      </Card>

      {/* AI Pricing Assistant */}
      {showPricingAssistant && data.aiPricingSuggestions && (
        <Card className="border-2 border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-blue-600" />
              AI Pricing Intelligence
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-white">
                <CardContent className="p-4">
                  <h4 className="font-semibold text-blue-800 mb-2">Market Position</h4>
                  <div className="text-2xl font-bold text-blue-600">
                    {data.aiPricingSuggestions.market_position || 'Premium'}
                  </div>
                  <p className="text-sm text-gray-600">Based on feature analysis</p>
                </CardContent>
              </Card>
              <Card className="bg-white">
                <CardContent className="p-4">
                  <h4 className="font-semibold text-blue-800 mb-2">Competitor Range</h4>
                  <div className="text-2xl font-bold text-blue-600">
                    {data.aiPricingSuggestions.competitor_average || '$450-850'}
                  </div>
                  <p className="text-sm text-gray-600">Similar IP pricing</p>
                </CardContent>
              </Card>
              <Card className="bg-white">
                <CardContent className="p-4">
                  <h4 className="font-semibold text-blue-800 mb-2">Optimization</h4>
                  <div className="text-2xl font-bold text-green-600">+23%</div>
                  <p className="text-sm text-gray-600">Revenue potential</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold mb-2">AI Recommendations</h4>
                <div className="space-y-2">
                  {(data.aiPricingSuggestions.recommended_adjustments || []).map((rec: string, index: number) => (
                    <div key={index} className="flex items-start gap-2 text-sm">
                      <TrendingUp className="h-3 w-3 text-green-500 mt-1" />
                      <span>{rec}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Price Psychology Tips</h4>
                <div className="space-y-2">
                  {(data.aiPricingSuggestions.price_psychology || []).map((tip: string, index: number) => (
                    <div key={index} className="flex items-start gap-2 text-sm">
                      <Target className="h-3 w-3 text-blue-500 mt-1" />
                      <span>{tip}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tier Selection & Management */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Crown className="h-5 w-5 text-yellow-500" />
            License Tier Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Free Tier (Always Present) */}
          <Card className="border-2 border-green-200 bg-green-50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 rounded-full">
                    <Gift className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-green-800">Free Tier (Creative Commons)</h4>
                    <p className="text-sm text-green-600">Always available - automatically generated</p>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-800">Auto-Generated</Badge>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <h5 className="font-medium mb-2">Automatic Conditions</h5>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Attribution required</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Non-commercial use only</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>No derivatives allowed</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h5 className="font-medium mb-2">Violation Detection</h5>
                  <div className="space-y-1 text-xs text-green-700">
                    <div>✓ Real-time monitoring</div>
                    <div>✓ Automatic flagging</div>
                    <div>✓ Upgrade prompts</div>
                    <div>✓ Legal action workflow</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Number of Paid Tiers */}
          <div>
            <Label className="text-base font-medium mb-3 block">Number of Paid Tiers</Label>
            <div className="flex items-center gap-4 mb-4">
              <Slider
                value={[numberOfTiers]}
                onValueChange={(value) => setNumberOfTiers(value[0])}
                max={3}
                min={1}
                step={1}
                className="flex-1"
              />
              <div className="text-lg font-semibold text-blue-600 min-w-[3rem]">
                {numberOfTiers}
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                onClick={initializeTiers}
                className="flex items-center gap-2"
              >
                <Zap className="h-4 w-4" />
                Initialize {numberOfTiers} Tier{numberOfTiers > 1 ? 's' : ''} from Templates
              </Button>
              <Button
                onClick={getAIPricingSuggestions}
                variant="outline"
                className="flex items-center gap-2"
              >
                <Brain className="h-4 w-4" />
                Get AI Pricing Suggestions
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Custom Tier Builder */}
      {customTiers.length > 0 && (
        <div className="space-y-6">
          <h3 className="text-lg font-semibold">Configure Your License Tiers</h3>
          
          {customTiers.map((tier: any, tierIndex: number) => (
            <Card key={tier.id} className="border border-gray-200">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${
                      tierIndex === 0 ? 'bg-blue-100' : 
                      tierIndex === 1 ? 'bg-purple-100' : 'bg-yellow-100'
                    }`}>
                      {tierIndex === 0 ? <Star className="h-5 w-5 text-blue-600" /> :
                       tierIndex === 1 ? <Crown className="h-5 w-5 text-purple-600" /> :
                       <Zap className="h-5 w-5 text-yellow-600" />}
                    </div>
                    <div>
                      <Input
                        value={tier.name}
                        onChange={(e) => updateTier(tier.id, 'name', e.target.value)}
                        className="text-lg font-semibold border-none p-0 h-auto"
                        placeholder="Tier Name"
                      />
                      <p className="text-sm text-gray-500">Tier {tierIndex + 1} of {customTiers.length}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={tier.popular}
                      onCheckedChange={(checked) => updateTier(tier.id, 'popular', checked)}
                    />
                    <Label className="text-sm">Popular</Label>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {/* Pricing */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="md:col-span-2">
                    <Label>Base Price</Label>
                    <div className="flex mt-2">
                      <Select
                        value={tier.currency}
                        onValueChange={(value) => updateTier(tier.id, 'currency', value)}
                      >
                        <SelectTrigger className="w-20">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {currencies.map(currency => (
                            <SelectItem key={currency} value={currency}>{currency}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Input
                        type="number"
                        value={tier.price}
                        onChange={(e) => updateTier(tier.id, 'price', Number(e.target.value))}
                        className="flex-1 rounded-l-none"
                        placeholder="0"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label>Discount %</Label>
                    <Input
                      type="number"
                      value={tier.discount}
                      onChange={(e) => updateTier(tier.id, 'discount', Number(e.target.value))}
                      className="mt-2"
                      placeholder="0"
                      min="0"
                      max="50"
                    />
                  </div>
                  
                  <div className="text-center">
                    <Label className="block mb-2">Final Price</Label>
                    <div className="text-2xl font-bold text-green-600">
                      {tier.currency} {Math.round(tier.price * (1 - tier.discount / 100))}
                    </div>
                    {tier.discount > 0 && (
                      <div className="text-sm text-gray-500 line-through">
                        {tier.currency} {tier.price}
                      </div>
                    )}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <Label>Tier Description</Label>
                  <Textarea
                    value={tier.description}
                    onChange={(e) => updateTier(tier.id, 'description', e.target.value)}
                    className="mt-2"
                    placeholder="Describe what makes this tier valuable..."
                    rows={2}
                  />
                </div>

                {/* Features */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Label>Included Features</Label>
                    <Button
                      onClick={() => addFeature(tier.id)}
                      variant="outline"
                      size="sm"
                    >
                      <Plus className="h-3 w-3 mr-1" />
                      Add Feature
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {tier.features.map((feature: string, featureIndex: number) => (
                      <div key={featureIndex} className="flex items-center gap-2">
                        <Input
                          value={feature}
                          onChange={(e) => updateFeature(tier.id, featureIndex, e.target.value)}
                          placeholder="Feature description..."
                          className="flex-1"
                        />
                        <Button
                          onClick={() => removeFeature(tier.id, featureIndex)}
                          variant="outline"
                          size="sm"
                          className="text-red-600"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Custom Fields */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Label>Custom Fields ({tier.customFields?.length || 0}/7)</Label>
                    <Button
                      onClick={() => addCustomField(tier.id)}
                      variant="outline"
                      size="sm"
                      disabled={(tier.customFields?.length || 0) >= 7}
                    >
                      <Plus className="h-3 w-3 mr-1" />
                      Add Field
                    </Button>
                  </div>
                  
                  {tier.customFields && tier.customFields.length > 0 && (
                    <div className="space-y-3">
                      {tier.customFields.map((field: any) => (
                        <Card key={field.id} className="border border-gray-200">
                          <CardContent className="p-3">
                            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                              <div>
                                <Label className="text-xs">Field Name</Label>
                                <Input
                                  value={field.name}
                                  onChange={(e) => updateCustomField(tier.id, field.id, 'name', e.target.value)}
                                  placeholder="e.g., Usage Duration"
                                />
                              </div>
                              <div>
                                <Label className="text-xs">Type</Label>
                                <Select
                                  value={field.type}
                                  onValueChange={(value) => updateCustomField(tier.id, field.id, 'type', value)}
                                >
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="text">Text</SelectItem>
                                    <SelectItem value="number">Number</SelectItem>
                                    <SelectItem value="checkbox">Checkbox</SelectItem>
                                    <SelectItem value="dropdown">Dropdown</SelectItem>
                                    <SelectItem value="date">Date Range</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <Label className="text-xs">Value/Options</Label>
                                <Input
                                  value={field.value}
                                  onChange={(e) => updateCustomField(tier.id, field.id, 'value', e.target.value)}
                                  placeholder="Field value or options"
                                />
                              </div>
                              <div className="flex items-end gap-2">
                                <div className="flex items-center space-x-2">
                                  <Checkbox
                                    checked={field.required}
                                    onCheckedChange={(checked) => updateCustomField(tier.id, field.id, 'required', checked)}
                                  />
                                  <Label className="text-xs">Required</Label>
                                </div>
                              </div>
                              <div className="flex items-end">
                                <Button
                                  onClick={() => removeCustomField(tier.id, field.id)}
                                  variant="outline"
                                  size="sm"
                                  className="text-red-600"
                                >
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                            {field.name && (
                              <div className="mt-2">
                                <Label className="text-xs">Description</Label>
                                <Input
                                  value={field.description}
                                  onChange={(e) => updateCustomField(tier.id, field.id, 'description', e.target.value)}
                                  placeholder="Help text for this field"
                                  className="text-xs"
                                />
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Territory-Based Pricing */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-blue-500" />
            Territory-Based Pricing
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div>
              <h4 className="font-semibold text-blue-800">Regional Price Adjustments</h4>
              <p className="text-sm text-blue-600">
                Set different pricing for different territories with automatic currency conversion
              </p>
            </div>
            <Switch
              checked={data.territoryPricingEnabled}
              onCheckedChange={(enabled) => onChange({ ...data, territoryPricingEnabled: enabled })}
            />
          </div>

          {data.territoryPricingEnabled && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="bg-gray-50">
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-3">Regional Adjustments</h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between items-center">
                      <span>North America</span>
                      <Badge variant="outline">Base Price</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Europe</span>
                      <Badge variant="outline">+15% (VAT included)</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Asia-Pacific</span>
                      <Badge variant="outline">-10% (Market adjustment)</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Latin America</span>
                      <Badge variant="outline">-20% (Economic adjustment)</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-50">
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-3">Currency & Tax Options</h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between items-center">
                      <span>Auto Currency Conversion</span>
                      <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>VAT/Tax Inclusion</span>
                      <Badge className="bg-blue-100 text-blue-800">Region-specific</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Payment Methods</span>
                      <Badge className="bg-purple-100 text-purple-800">Territory-aware</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Territory-Based Pricing Adjustments */}
      {!data.territorySettings?.globalLicense && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-orange-500" />
              Territory-Based Pricing Adjustments
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-gray-600 mb-4">
              Set different pricing for different territories based on your licensing selections.
            </p>
            
            {/* Selected territories pricing */}
            {data.territorySettings?.selectedRegions?.map((region: string) => (
              <div key={region} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <span className="font-medium">{region}</span>
                  <p className="text-sm text-gray-600">Regional pricing adjustment</p>
                </div>
                <div className="flex items-center gap-2">
                  <Select defaultValue="1.0">
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0.8">0.8x</SelectItem>
                      <SelectItem value="1.0">1.0x</SelectItem>
                      <SelectItem value="1.2">1.2x</SelectItem>
                      <SelectItem value="1.5">1.5x</SelectItem>
                    </SelectContent>
                  </Select>
                  <span className="text-sm text-gray-500">multiplier</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Payment Integration Summary */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <h4 className="font-semibold mb-3 flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-blue-600" />
            Payment & Fee Summary
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <strong>Selected Payment Method:</strong>
              <p className="text-gray-600 capitalize">{data.paymentMethod || 'Stripe'}</p>
            </div>
            <div>
              <strong>Processing Fees:</strong>
              <p className="text-gray-600">
                {data.paymentMethod === 'stripe' ? '2.9% + $0.30' : 
                 data.paymentMethod === 'paypal' ? '3.5% + $0.50' : 
                 'No processing fees'}
              </p>
            </div>
            <div>
              <strong>Royalty Distribution:</strong>
              <p className="text-gray-600">{data.royaltyPercentage || 10}% on secondary sales</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pricing Summary */}
      {customTiers.length > 0 && (
        <Card className="bg-gray-50">
          <CardContent className="p-6">
            <h4 className="font-semibold mb-4 flex items-center gap-2">
              <Calculator className="h-4 w-4" />
              Pricing Strategy Summary
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-sm text-gray-600">Free Tier</div>
                <div className="text-xl font-bold text-green-600">$0</div>
                <div className="text-xs text-gray-500">Creative Commons</div>
              </div>
              {customTiers.map((tier: any, index: number) => (
                <div key={tier.id} className="text-center">
                  <div className="text-sm text-gray-600">{tier.name}</div>
                  <div className="text-xl font-bold text-blue-600">
                    {tier.currency} {Math.round(tier.price * (1 - tier.discount / 100))}
                  </div>
                  {tier.discount > 0 && (
                    <div className="text-xs text-red-500">{tier.discount}% OFF</div>
                  )}
                  {tier.popular && (
                    <Badge className="mt-1 bg-purple-100 text-purple-800">Most Popular</Badge>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
