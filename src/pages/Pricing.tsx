
import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Star, Globe, Shield, Zap, Crown, Users, TrendingUp } from 'lucide-react';

const Pricing = () => {
  const [currency, setCurrency] = useState('USD');
  const [billingCycle, setBillingCycle] = useState('monthly');

  const currencies = ['USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD'];
  
  const plans = [
    {
      name: "Basic",
      price: { monthly: 50, yearly: 500 },
      description: "Perfect for individual creators getting started",
      color: "border-gray-200",
      buttonColor: "bg-gray-900 hover:bg-gray-800",
      popular: false,
      features: [
        "Up to 10 IP registrations",
        "Basic blockchain protection",
        "Market valuation reports",
        "Email support",
        "Mobile app access",
        "Basic analytics dashboard",
        "Standard licensing templates",
        "Community forum access"
      ],
      limits: {
        registrations: "10",
        storage: "5GB",
        support: "Email",
        analytics: "Basic"
      }
    },
    {
      name: "Professional",
      price: { monthly: 150, yearly: 1500 },
      description: "Ideal for growing creators and small teams",
      color: "border-blue-500",
      buttonColor: "bg-blue-600 hover:bg-blue-700",
      popular: true,
      features: [
        "Up to 100 IP registrations",
        "Advanced blockchain protection",
        "Real-time market valuations",
        "Priority email & chat support",
        "Advanced analytics & insights",
        "Custom licensing agreements",
        "Global IP monitoring",
        "API access for integrations",
        "Co-creation project tools",
        "Portfolio optimization AI",
        "Watermarking & DRM tools",
        "International filing assistance"
      ],
      limits: {
        registrations: "100",
        storage: "50GB",
        support: "Priority",
        analytics: "Advanced"
      }
    },
    {
      name: "Enterprise",
      price: { monthly: 500, yearly: 5000 },
      description: "Comprehensive solution for large organizations",
      color: "border-purple-500",
      buttonColor: "bg-purple-600 hover:bg-purple-700",
      popular: false,
      features: [
        "Unlimited IP registrations",
        "Enterprise blockchain security",
        "AI-powered market predictions",
        "24/7 dedicated support",
        "White-label solutions",
        "Custom integrations",
        "Advanced team management",
        "Legal consultation included",
        "Custom compliance tools",
        "Multi-jurisdiction filing",
        "Advanced reporting suite",
        "Dedicated account manager",
        "Custom training sessions",
        "SLA guarantees",
        "Priority feature requests"
      ],
      limits: {
        registrations: "Unlimited",
        storage: "Unlimited",
        support: "24/7 Dedicated",
        analytics: "Enterprise"
      }
    }
  ];

  const getCurrencySymbol = (currency: string) => {
    const symbols = { USD: '$', EUR: '€', GBP: '£', JPY: '¥', CAD: 'C$', AUD: 'A$' };
    return symbols[currency as keyof typeof symbols] || '$';
  };

  const getConvertedPrice = (usdPrice: number) => {
    const rates = { USD: 1, EUR: 0.85, GBP: 0.73, JPY: 110, CAD: 1.25, AUD: 1.35 };
    const rate = rates[currency as keyof typeof rates] || 1;
    return Math.round(usdPrice * rate);
  };

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Simple, Transparent <span className="text-blue-200">Pricing</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Choose the perfect plan to protect and monetize your intellectual property
            </p>
            
            {/* Currency and Billing Toggle */}
            <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8">
              <div className="flex items-center space-x-4">
                <span className="text-blue-200">Currency:</span>
                <select 
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="bg-white/10 backdrop-blur-sm border-white/20 text-white rounded-lg px-4 py-2"
                >
                  {currencies.map(curr => (
                    <option key={curr} value={curr} className="text-gray-900">{curr}</option>
                  ))}
                </select>
              </div>
              
              <div className="flex items-center space-x-4">
                <span className="text-blue-200">Billing:</span>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-1">
                  <button
                    onClick={() => setBillingCycle('monthly')}
                    className={`px-4 py-2 rounded ${billingCycle === 'monthly' ? 'bg-white text-blue-600' : 'text-white'}`}
                  >
                    Monthly
                  </button>
                  <button
                    onClick={() => setBillingCycle('yearly')}
                    className={`px-4 py-2 rounded ${billingCycle === 'yearly' ? 'bg-white text-blue-600' : 'text-white'}`}
                  >
                    Yearly
                    <Badge className="ml-2 bg-green-500 text-white text-xs">Save 17%</Badge>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {plans.map((plan, index) => (
              <Card 
                key={plan.name} 
                className={`relative overflow-hidden ${plan.color} ${plan.popular ? 'ring-2 ring-blue-500 shadow-xl scale-105' : 'hover:shadow-lg'} transition-all duration-300`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-blue-500 text-white text-center py-2 text-sm font-medium">
                    <Star className="inline w-4 h-4 mr-1" />
                    Most Popular
                  </div>
                )}
                
                <CardHeader className={`text-center ${plan.popular ? 'pt-12' : 'pt-6'}`}>
                  <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">
                      {getCurrencySymbol(currency)}{getConvertedPrice(plan.price[billingCycle as keyof typeof plan.price])}
                    </span>
                    <span className="text-gray-600 ml-2">
                      /{billingCycle === 'monthly' ? 'month' : 'year'}
                    </span>
                  </div>
                  <p className="text-gray-600 mt-2">{plan.description}</p>
                </CardHeader>
                
                <CardContent className="px-6 pb-6">
                  <Button className={`w-full mb-6 ${plan.buttonColor}`}>
                    {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                  </Button>
                  
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Registrations:</span>
                        <br />
                        <span className="text-gray-600">{plan.limits.registrations}</span>
                      </div>
                      <div>
                        <span className="font-medium">Storage:</span>
                        <br />
                        <span className="text-gray-600">{plan.limits.storage}</span>
                      </div>
                      <div>
                        <span className="font-medium">Support:</span>
                        <br />
                        <span className="text-gray-600">{plan.limits.support}</span>
                      </div>
                      <div>
                        <span className="font-medium">Analytics:</span>
                        <br />
                        <span className="text-gray-600">{plan.limits.analytics}</span>
                      </div>
                    </div>
                    
                    <div className="border-t pt-4">
                      <h4 className="font-semibold mb-3">Features included:</h4>
                      <ul className="space-y-2">
                        {plan.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start">
                            <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Feature Comparison */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-16">
            <h2 className="text-3xl font-bold text-center mb-8">Feature Comparison</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-4 font-semibold">Features</th>
                    <th className="text-center py-4 font-semibold">Basic</th>
                    <th className="text-center py-4 font-semibold">Professional</th>
                    <th className="text-center py-4 font-semibold">Enterprise</th>
                  </tr>
                </thead>
                <tbody className="space-y-2">
                  {[
                    ['IP Registrations', '10', '100', 'Unlimited'],
                    ['Blockchain Protection', '✓', '✓', '✓'],
                    ['Market Valuations', 'Basic', 'Real-time', 'AI-Powered'],
                    ['Support', 'Email', 'Priority', '24/7 Dedicated'],
                    ['API Access', '✗', '✓', '✓'],
                    ['Custom Integrations', '✗', 'Limited', 'Unlimited'],
                    ['Legal Consultation', '✗', '✗', '✓'],
                    ['White-label Solutions', '✗', '✗', '✓']
                  ].map(([feature, basic, pro, enterprise], idx) => (
                    <tr key={idx} className="border-b hover:bg-gray-50">
                      <td className="py-3 font-medium">{feature}</td>
                      <td className="text-center py-3">{basic}</td>
                      <td className="text-center py-3">{pro}</td>
                      <td className="text-center py-3">{enterprise}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold mb-2">Can I upgrade or downgrade my plan?</h3>
                <p className="text-gray-600 mb-4">Yes, you can change your plan at any time. Changes take effect immediately, and we'll prorate the billing.</p>
                
                <h3 className="font-semibold mb-2">Is there a free trial?</h3>
                <p className="text-gray-600 mb-4">We offer a 14-day free trial for all plans. No credit card required to start.</p>
                
                <h3 className="font-semibold mb-2">What payment methods do you accept?</h3>
                <p className="text-gray-600">We accept all major credit cards, PayPal, and bank transfers for Enterprise plans.</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Is my IP data secure?</h3>
                <p className="text-gray-600 mb-4">Absolutely. We use bank-level encryption and blockchain technology to protect your intellectual property.</p>
                
                <h3 className="font-semibold mb-2">Can I cancel anytime?</h3>
                <p className="text-gray-600 mb-4">Yes, you can cancel your subscription at any time. Your access continues until the end of your billing period.</p>
                
                <h3 className="font-semibold mb-2">Do you offer discounts for non-profits?</h3>
                <p className="text-gray-600">Yes, we offer special pricing for educational institutions and non-profit organizations.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Pricing;
