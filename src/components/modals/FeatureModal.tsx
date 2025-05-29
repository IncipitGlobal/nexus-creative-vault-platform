
import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Check, Star, ArrowRight, Shield, Globe, Users, Zap, TrendingUp, Award } from 'lucide-react';

interface FeatureModalProps {
  isOpen: boolean;
  onClose: () => void;
  feature: {
    title: string;
    description: string;
    icon: React.ReactNode;
    color: string;
    features: string[];
    pricing: {
      basic: string;
      pro: string;
      enterprise: string;
    };
    benefits: string[];
    testimonial?: {
      text: string;
      author: string;
      company: string;
    };
  } | null;
}

const FeatureModal: React.FC<FeatureModalProps> = ({ isOpen, onClose, feature }) => {
  if (!feature) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center text-2xl font-bold">
            <div className={`p-3 rounded-lg mr-4 ${feature.color}`}>
              {feature.icon}
            </div>
            {feature.title}
          </DialogTitle>
        </DialogHeader>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-6">
          {/* Left Column - Features & Benefits */}
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Key Features</h3>
              <div className="space-y-3">
                {feature.features.map((item, index) => (
                  <div key={index} className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Benefits</h3>
              <div className="space-y-3">
                {feature.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center">
                    <Star className="h-5 w-5 text-blue-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {feature.testimonial && (
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                  <p className="text-gray-700 italic mb-3">"{feature.testimonial.text}"</p>
                  <div className="text-sm">
                    <span className="font-semibold">{feature.testimonial.author}</span>
                    <span className="text-gray-600"> - {feature.testimonial.company}</span>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column - Pricing & CTAs */}
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Pricing Plans</h3>
              <div className="space-y-4">
                <Card className="border-2 border-gray-200 hover:border-blue-300 transition-colors">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Basic</span>
                      <Badge variant="secondary">Most Popular</Badge>
                    </div>
                    <div className="text-2xl font-bold text-gray-900 mb-2">{feature.pricing.basic}</div>
                    <Button className="w-full" variant="outline">
                      Get Started
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-2 border-blue-300 bg-blue-50">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Professional</span>
                      <Badge className="bg-blue-600">Recommended</Badge>
                    </div>
                    <div className="text-2xl font-bold text-gray-900 mb-2">{feature.pricing.pro}</div>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">
                      Upgrade Now
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-2 border-purple-300 bg-purple-50">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Enterprise</span>
                      <Badge className="bg-purple-600">Custom</Badge>
                    </div>
                    <div className="text-2xl font-bold text-gray-900 mb-2">{feature.pricing.enterprise}</div>
                    <Button className="w-full bg-purple-600 hover:bg-purple-700">
                      Contact Sales
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold mb-3">Why Choose IGL Nexus?</h4>
              <div className="space-y-2">
                <div className="flex items-center">
                  <Shield className="h-4 w-4 text-green-500 mr-2" />
                  <span className="text-sm">Bank-level security</span>
                </div>
                <div className="flex items-center">
                  <Globe className="h-4 w-4 text-blue-500 mr-2" />
                  <span className="text-sm">Global compliance</span>
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 text-purple-500 mr-2" />
                  <span className="text-sm">10M+ creators trust us</span>
                </div>
                <div className="flex items-center">
                  <Award className="h-4 w-4 text-orange-500 mr-2" />
                  <span className="text-sm">Industry leader since 2020</span>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-6 text-center">
              <h4 className="font-bold text-lg mb-2">Ready to Get Started?</h4>
              <p className="text-blue-100 mb-4">Join thousands of creators protecting their IP</p>
              <Button className="bg-white text-blue-600 hover:bg-gray-100">
                Start Free Trial
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FeatureModal;
