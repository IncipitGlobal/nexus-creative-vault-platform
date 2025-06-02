
import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { 
  Zap, 
  Globe, 
  Settings, 
  CreditCard, 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  Hash,
  Store,
  DollarSign,
  TrendingUp
} from 'lucide-react';
import { TerritorySelector } from '../TerritorySelector';
import { RulesSyntaxAssistant } from '../RulesSyntaxAssistant';

interface EnhancedTokenizationStepProps {
  data: any;
  onChange: (data: any) => void;
  validationErrors?: any;
}

export const EnhancedTokenizationStep: React.FC<EnhancedTokenizationStepProps> = ({ 
  data, 
  onChange, 
  validationErrors 
}) => {
  const [showRulesAssistant, setShowRulesAssistant] = useState(false);

  const monetizationPlatforms = [
    { id: 'amazon', name: 'Amazon', icon: '🛒' },
    { id: 'walmart', name: 'Walmart', icon: '🏪' },
    { id: 'ebay', name: 'eBay', icon: '🏷️' },
    { id: 'tiktok', name: 'TikTok Shop', icon: '🎵' },
    { id: 'meta', name: 'Meta/Facebook Shop', icon: '📘' },
    { id: 'shopify', name: 'Shopify', icon: '🛍️' },
    { id: 'woocommerce', name: 'WooCommerce', icon: '💼' },
    { id: 'etsy', name: 'Etsy', icon: '🎨' }
  ];

  const handlePlatformChange = (platformId: string, checked: boolean) => {
    const currentPlatforms = data.selectedMonetizationPlatforms || [];
    if (checked) {
      onChange({
        ...data,
        selectedMonetizationPlatforms: [...currentPlatforms, platformId]
      });
    } else {
      onChange({
        ...data,
        selectedMonetizationPlatforms: currentPlatforms.filter((p: string) => p !== platformId)
      });
    }
  };

  const handleCustomRulesChange = (rules: any[]) => {
    onChange({
      ...data,
      customRules: rules
    });
  };

  return (
    <div className="space-y-8">
      {/* IP Certificate Hash - Required Field */}
      <Card className="border-amber-200 bg-amber-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-amber-800">
            <Hash className="h-5 w-5" />
            IP Certificate Registration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="ipCertificateHash" className="text-base font-medium">
              IP Certificate Hash *
            </Label>
            <Input
              id="ipCertificateHash"
              type="text"
              value={data.ipCertificateHash || ''}
              onChange={(e) => onChange({ ...data, ipCertificateHash: e.target.value })}
              placeholder="IGLNX-ABC123-DEF456-GHI789 (Development placeholder)"
              className={`mt-2 ${validationErrors?.ipCertificateHash ? 'border-red-500' : ''}`}
              required
            />
            {validationErrors?.ipCertificateHash && (
              <p className="text-red-500 text-sm mt-1">{validationErrors.ipCertificateHash}</p>
            )}
            <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Important:</strong> This hash must correspond to your previously registered IP certificate. 
                It is not the same as the digital certificate of ownership. Linking the two ensures enhanced 
                authenticity and security for both owners and buyers.
              </p>
              <p className="text-xs text-blue-600 mt-2">
                In production, this field will be automatically filled with the verified hash from the 
                IGL Nexus IP Global Registration System.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tokenization Toggle */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-blue-500" />
            IGL Nexus Tokenization
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
            <div>
              <h4 className="font-semibold text-blue-800">Enable IP Tokenization</h4>
              <p className="text-sm text-blue-600">
                Create an immutable digital record of your intellectual property rights
              </p>
            </div>
            <Switch
              checked={data.enableTokenization}
              onCheckedChange={(enabled) => onChange({ ...data, enableTokenization: enabled })}
            />
          </div>

          {data.enableTokenization && (
            <div className="space-y-6">
              {/* Token ID Preview */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <Label className="text-sm font-medium text-gray-600">Token ID Preview</Label>
                <div className="mt-2 font-mono text-sm bg-white p-3 rounded border">
                  {data.tokenId || `IGLNX-${Date.now().toString().slice(-6)}-${Math.random().toString(36).substr(2, 4).toUpperCase()}`}
                </div>
              </div>

              {/* Advanced Rule Settings */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold">Automatic Rule Detection & Enforcement</h4>
                    <p className="text-sm text-gray-600">AI-powered compliance monitoring</p>
                  </div>
                  <Switch
                    checked={data.autoRuleCheckingEnabled}
                    onCheckedChange={(enabled) => onChange({ ...data, autoRuleCheckingEnabled: enabled })}
                  />
                </div>

                {data.autoRuleCheckingEnabled && (
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="font-medium text-green-800">
                        {data.detectedRules?.length || 3} licensing rules detected automatically
                      </span>
                    </div>
                    <div className="text-sm text-green-700 space-y-1">
                      <div>✓ Commercial use restrictions</div>
                      <div>✓ Attribution requirements</div>
                      <div>✓ Territory limitations</div>
                      {data.detectedRules?.length > 3 && (
                        <div>✓ {data.detectedRules.length - 3} additional custom rules</div>
                      )}
                    </div>
                  </div>
                )}

                <Button
                  onClick={() => setShowRulesAssistant(!showRulesAssistant)}
                  variant="outline"
                  className="w-full"
                >
                  <Settings className="h-4 w-4 mr-2" />
                  {showRulesAssistant ? 'Hide' : 'Configure'} Custom Rules & Conditions
                </Button>
              </div>

              {/* Custom Conditions */}
              <div>
                <Label>Custom Licensing Conditions</Label>
                <Textarea
                  value={data.customConditions?.join('\n') || ''}
                  onChange={(e) => onChange({
                    ...data,
                    customConditions: e.target.value.split('\n').filter(c => c.trim())
                  })}
                  placeholder="Enter additional licensing terms, one per line..."
                  className="mt-2"
                  rows={3}
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Territory & Global Licensing */}
      <TerritorySelector 
        data={data}
        onChange={onChange}
      />

      {/* Payment Integration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-green-500" />
            Payment & Revenue Setup
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Payment Method</Label>
            <Select
              value={data.paymentMethod}
              onValueChange={(value) => onChange({ ...data, paymentMethod: value })}
            >
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Select payment method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="stripe">Stripe (2.9% + $0.30)</SelectItem>
                <SelectItem value="paypal">PayPal (3.5% + $0.50)</SelectItem>
                <SelectItem value="bank">Direct Bank Transfer (No fees)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Royalty Percentage</Label>
              <div className="flex items-center gap-2 mt-2">
                <Input
                  type="number"
                  value={data.royaltyPercentage}
                  onChange={(e) => onChange({ ...data, royaltyPercentage: Number(e.target.value) })}
                  min="0"
                  max="50"
                  className="flex-1"
                />
                <span className="text-sm text-gray-500">%</span>
              </div>
            </div>
            <div>
              <Label>Platform Fee</Label>
              <div className="flex items-center gap-2 mt-2">
                <Input
                  type="number"
                  value={data.platformFee}
                  onChange={(e) => onChange({ ...data, platformFee: Number(e.target.value) })}
                  min="0"
                  max="15"
                  className="flex-1"
                />
                <span className="text-sm text-gray-500">%</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Connect Monetization Platforms (Optional) */}
      <Card className="border-green-200 bg-green-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-green-800">
            <Store className="h-5 w-5" />
            Connect Monetization Platforms (Optional)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <div className="flex items-start gap-3">
              <TrendingUp className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <p className="text-sm text-blue-800 font-medium mb-2">
                  Supercharge Your IP Monetization
                </p>
                <p className="text-sm text-blue-700">
                  By selecting these platforms, your token will automatically track real-world product usage 
                  and sales to enforce licensing agreements and calculate royalties on secondary sales. 
                  Once tokenized, intelligent tracking becomes active across all connected platforms, 
                  maximizing your revenue potential and protecting your IP rights.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {monetizationPlatforms.map((platform) => (
              <div key={platform.id} className="flex items-center space-x-2 p-3 bg-white rounded-lg border">
                <Checkbox
                  id={platform.id}
                  checked={data.selectedMonetizationPlatforms?.includes(platform.id) || false}
                  onCheckedChange={(checked) => handlePlatformChange(platform.id, checked as boolean)}
                />
                <label
                  htmlFor={platform.id}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer flex items-center gap-2"
                >
                  <span className="text-lg">{platform.icon}</span>
                  {platform.name}
                </label>
              </div>
            ))}
          </div>

          {(data.selectedMonetizationPlatforms?.length > 0) && (
            <div className="bg-green-50 p-3 rounded-lg border border-green-200">
              <div className="flex items-center gap-2 mb-1">
                <DollarSign className="h-4 w-4 text-green-600" />
                <span className="font-medium text-green-800">
                  {data.selectedMonetizationPlatforms.length} platforms connected
                </span>
              </div>
              <p className="text-sm text-green-700">
                Automatic tracking and royalty collection will be activated upon tokenization.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Certificate Generation Preview */}
      <Card className="bg-purple-50 border-purple-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-purple-100 rounded-full">
              <Shield className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h4 className="font-semibold text-purple-800 mb-2">Digital Certificate Preview</h4>
              <p className="text-purple-700 text-sm mb-3">
                Upon tokenization, a comprehensive Digital Certificate of Ownership will be generated 
                and delivered via email, containing all licensing details, territory information, 
                and verification codes.
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <strong>Certificate will include:</strong>
                  <ul className="list-disc list-inside mt-1 space-y-1 text-purple-600">
                    <li>Creator verification details</li>
                    <li>Territory & licensing scope</li>
                    <li>Payment & royalty settings</li>
                    <li>Connected platform tracking</li>
                  </ul>
                </div>
                <div>
                  <strong>Delivery & Storage:</strong>
                  <ul className="list-disc list-inside mt-1 space-y-1 text-purple-600">
                    <li>PDF via email</li>
                    <li>Account storage</li>
                    <li>Verification hash</li>
                    <li>Download links</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Rules Assistant */}
      {showRulesAssistant && (
        <RulesSyntaxAssistant 
          customRules={data.customRules || []}
          onRulesChange={handleCustomRulesChange}
        />
      )}
    </div>
  );
};
