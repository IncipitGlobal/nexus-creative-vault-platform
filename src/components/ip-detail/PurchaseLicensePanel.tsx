
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Calculator, 
  Download, 
  ShoppingCart, 
  CreditCard,
  Zap,
  Shield,
  Clock,
  TrendingUp,
  DollarSign,
  Eye
} from 'lucide-react';

interface LicenseOption {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  popular?: boolean;
  discount?: number;
}

interface PurchaseLicensePanelProps {
  licenseOptions: LicenseOption[];
  onPurchase: (licenseId: string, quantity: number) => void;
  onPreviewDownload: () => void;
  aiValuation: {
    current: number;
    trend: string;
    confidence: number;
  };
}

const PurchaseLicensePanel: React.FC<PurchaseLicensePanelProps> = ({
  licenseOptions,
  onPurchase,
  onPreviewDownload,
  aiValuation
}) => {
  const [selectedLicense, setSelectedLicense] = useState(licenseOptions[0]?.id || '');
  const [quantity, setQuantity] = useState(1);
  const [isCalculating, setIsCalculating] = useState(false);

  const selectedOption = licenseOptions.find(option => option.id === selectedLicense);
  
  const calculateTotal = () => {
    if (!selectedOption) return 0;
    const basePrice = selectedOption.price;
    const discount = selectedOption.discount || 0;
    const discountedPrice = basePrice * (1 - discount / 100);
    return discountedPrice * quantity;
  };

  const handleCalculateAndPurchase = () => {
    setIsCalculating(true);
    // Simulate calculation time
    setTimeout(() => {
      setIsCalculating(false);
      onPurchase(selectedLicense, quantity);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* AI Valuation Card */}
      <Card className="bg-gradient-to-r from-green-500 to-blue-500 text-white animate-fade-in">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm opacity-90 mb-1">AI Market Valuation</div>
              <div className="text-3xl font-bold">${aiValuation.current.toLocaleString()}</div>
              <div className="text-sm opacity-90">{aiValuation.trend} this month</div>
            </div>
            <div className="text-center">
              <TrendingUp className="h-8 w-8 mx-auto mb-2" />
              <div className="text-sm opacity-90">Confidence</div>
              <div className="text-2xl font-bold">{aiValuation.confidence}%</div>
            </div>
          </div>
          <div className="mt-4">
            <Progress value={aiValuation.confidence} className="bg-white/20" />
          </div>
        </CardContent>
      </Card>

      {/* License Selection */}
      <Card className="animate-fade-in">
        <CardHeader>
          <CardTitle className="flex items-center">
            <ShoppingCart className="h-5 w-5 mr-2" />
            Purchase License
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* License Options */}
          <div className="space-y-4">
            <label className="text-sm font-medium">Choose License Type</label>
            {licenseOptions.map((option) => (
              <div 
                key={option.id}
                className={`border rounded-lg p-4 cursor-pointer transition-all duration-300 hover:shadow-md ${
                  selectedLicense === option.id 
                    ? 'border-blue-500 bg-blue-50 shadow-md' 
                    : 'border-gray-200 hover:border-gray-300'
                } ${option.popular ? 'ring-2 ring-purple-200' : ''}`}
                onClick={() => setSelectedLicense(option.id)}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <h4 className="font-semibold text-lg">{option.name}</h4>
                    {option.popular && (
                      <Badge className="bg-purple-500 text-white animate-pulse">
                        Most Popular
                      </Badge>
                    )}
                    {option.discount && (
                      <Badge className="bg-green-500 text-white">
                        {option.discount}% OFF
                      </Badge>
                    )}
                  </div>
                  <div className="text-right">
                    {option.discount && (
                      <div className="text-sm text-gray-500 line-through">
                        ${option.price}
                      </div>
                    )}
                    <div className="text-2xl font-bold text-green-600">
                      ${option.discount ? Math.round(option.price * (1 - option.discount / 100)) : option.price}
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-600 text-sm mb-3">{option.description}</p>
                
                <div className="space-y-1">
                  {option.features.map((feature, index) => (
                    <div key={index} className="flex items-center text-sm text-gray-700">
                      <Shield className="h-4 w-4 text-green-500 mr-2" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Quantity Selection */}
          <div>
            <label className="text-sm font-medium mb-2 block">Quantity</label>
            <Input 
              type="number" 
              value={quantity} 
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              min="1"
              className="w-full"
            />
          </div>

          {/* Price Calculation */}
          <div className="bg-gray-50 rounded-lg p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Base Price:</span>
              <span className="font-medium">${selectedOption?.price || 0}</span>
            </div>
            
            {selectedOption?.discount && (
              <div className="flex justify-between items-center text-green-600">
                <span>Discount ({selectedOption.discount}%):</span>
                <span>-${Math.round((selectedOption.price * selectedOption.discount / 100) * quantity)}</span>
              </div>
            )}
            
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Quantity:</span>
              <span className="font-medium">×{quantity}</span>
            </div>
            
            <div className="border-t pt-3">
              <div className="flex justify-between items-center text-lg font-bold">
                <span>Total:</span>
                <span className="text-green-600">${calculateTotal().toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button 
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
              onClick={handleCalculateAndPurchase}
              disabled={isCalculating}
            >
              {isCalculating ? (
                <>
                  <Clock className="h-4 w-4 mr-2 animate-spin" />
                  Calculating...
                </>
              ) : (
                <>
                  <Calculator className="h-4 w-4 mr-2" />
                  Calculate & Purchase
                </>
              )}
            </Button>

            <Button 
              variant="outline" 
              className="w-full hover:bg-gray-50 transition-all duration-300 transform hover:scale-105"
              onClick={onPreviewDownload}
            >
              <Eye className="h-4 w-4 mr-2" />
              Preview Download
            </Button>
          </div>

          {/* Security Badge */}
          <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
            <Shield className="h-4 w-4" />
            <span>Secure payment powered by Stripe</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PurchaseLicensePanel;
