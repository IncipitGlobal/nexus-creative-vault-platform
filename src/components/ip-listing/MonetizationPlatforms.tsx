
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Zap, Package, ShoppingCart, TrendingUp, Globe, Store, Heart, Video } from 'lucide-react';

interface MonetizationPlatform {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  category: 'ecommerce' | 'social' | 'marketplace';
  isEnabled?: boolean;
}

interface MonetizationPlatformsProps {
  data: any;
  onChange: (data: any) => void;
}

export const MonetizationPlatforms: React.FC<MonetizationPlatformsProps> = ({ data, onChange }) => {
  const platforms: MonetizationPlatform[] = [
    {
      id: 'amazon',
      name: 'Amazon',
      description: 'Track product sales and licensing',
      icon: Package,
      category: 'ecommerce'
    },
    {
      id: 'walmart',
      name: 'Walmart',
      description: 'Monitor retail usage and royalties',
      icon: Store,
      category: 'ecommerce',
      isEnabled: true
    },
    {
      id: 'ebay',
      name: 'eBay',
      description: 'Detect resale and secondary markets',
      icon: ShoppingCart,
      category: 'marketplace'
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      description: 'Track viral content and usage',
      icon: Video,
      category: 'social'
    },
    {
      id: 'meta',
      name: 'Meta/Facebook',
      description: 'Monitor social media usage',
      icon: Globe,
      category: 'social',
      isEnabled: true
    },
    {
      id: 'shopify',
      name: 'Shopify',
      description: 'E-commerce platform integration',
      icon: Store,
      category: 'ecommerce'
    },
    {
      id: 'woocommerce',
      name: 'WooCommerce',
      description: 'WordPress commerce tracking',
      icon: Package,
      category: 'ecommerce'
    },
    {
      id: 'etsy',
      name: 'Etsy',
      description: 'Handmade and creative marketplace',
      icon: Heart,
      category: 'marketplace'
    }
  ];

  const selectedPlatforms = data.monetizationPlatforms || [];

  const togglePlatform = (platformId: string) => {
    const updatedPlatforms = selectedPlatforms.includes(platformId)
      ? selectedPlatforms.filter((id: string) => id !== platformId)
      : [...selectedPlatforms, platformId];

    onChange({
      ...data,
      monetizationPlatforms: updatedPlatforms
    });
  };

  const enabledCount = platforms.filter(p => p.isEnabled).length;

  return (
    <Card className="bg-gradient-to-r from-purple-50 via-blue-50 to-indigo-50 border-purple-200">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full">
            <Zap className="h-6 w-6 text-white" />
          </div>
          <div>
            <CardTitle className="text-xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Connect Monetization Platforms (Optional)
            </CardTitle>
            <p className="text-sm font-normal text-gray-600 mt-1">
              <Zap className="h-4 w-4 inline mr-1 text-purple-600" />
              <strong>Supercharge Your IP Monetization</strong>
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-6 p-4 bg-purple-100 rounded-lg border border-purple-200">
          <p className="text-sm text-purple-800">
            By selecting these platforms, your token will automatically track real-world product usage and sales to enforce licensing agreements and calculate royalties on secondary sales.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {platforms.map((platform) => {
            const Icon = platform.icon;
            const isSelected = selectedPlatforms.includes(platform.id);
            const isPreEnabled = platform.isEnabled;

            return (
              <Card 
                key={platform.id}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  isSelected ? 'ring-2 ring-purple-500 bg-purple-50' : 
                  isPreEnabled ? 'ring-2 ring-purple-400 bg-purple-25' : 'hover:shadow-lg'
                }`}
                onClick={() => togglePlatform(platform.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex items-center gap-2">
                      <Checkbox
                        checked={isSelected || isPreEnabled}
                        disabled={isPreEnabled}
                        onChange={() => {}}
                        className="mt-1"
                      />
                      <div className={`p-2 rounded-lg ${
                        isSelected || isPreEnabled ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'
                      }`}>
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-sm">{platform.name}</h4>
                        {isPreEnabled && (
                          <Badge variant="secondary" className="text-xs bg-purple-100 text-purple-700">
                            Tracking Enabled
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-gray-600">{platform.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-6 p-4 bg-indigo-50 rounded-lg border border-indigo-200">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="h-5 w-5 text-indigo-600" />
            <h4 className="font-semibold text-indigo-900">Platform Integration Benefits</h4>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-indigo-800">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
              <span>Automatic usage tracking and reporting</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
              <span>Real-time royalty calculations</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
              <span>Licensing enforcement automation</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
              <span>Secondary market monitoring</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
