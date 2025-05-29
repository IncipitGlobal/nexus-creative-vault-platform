
import React, { useState } from 'react';
import { Navigation } from "@/components/Navigation";
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Check, 
  Star, 
  Zap, 
  Crown, 
  Shield, 
  Globe, 
  Users, 
  Headphones, 
  ArrowRight,
  DollarSign
} from 'lucide-react';

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('USD');

  const currencies = [
    { code: 'USD', symbol: '$', name: 'US Dollar' },
    { code: 'EUR', symbol: '€', name: 'Euro' },
    { code: 'GBP', symbol: '£', name: 'British Pound' },
    { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
    { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' }
  ];

  const getCurrencySymbol = () => {
    return currencies.find(c => c.code === selectedCurrency)?.symbol || '$';
  };

  const convertPrice = (basePrice: number) => {
    const rates: { [key: string]: number } = {
      USD: 1,
      EUR: 0.85,
      GBP: 0.73,
      JPY: 110,
      CAD: 1.25
    };
    return Math.round(basePrice * (rates[selectedCurrency] || 1));
  };

  const plans = [
    {
      name: "Starter",
      description: "Perfect for individual creators and small projects",
      icon: <Star className="h-6 w-6" />,
      color: "border-gray-200",
      bgColor: "bg-gray-50",
      monthly: convertPrice(50),
      annual: convertPrice(500),
      popular: false,
      features: [
        "Up to 10 IP registrations",
        "Basic digital certificates",
        "Standard search & discovery",
        "Email support",
        "Basic analytics",
        "Single user account",
        "Mobile app access",
        "Standard templates"
      ],
      limitations: [
        "No collaboration tools",
        "Basic valuation only",
        "Standard support"
      ]
    },
    {
      name: "Professional",
      description: "Ideal for growing businesses and active creators",
      icon: <Zap className="h-6 w-6" />,
      color: "border-blue-500",
      bgColor: "bg-blue-50",
      monthly: convertPrice(150),
      annual: convertPrice(1500),
      popular: true,
      features: [
        "Unlimited IP registrations",
        "Advanced digital certificates",
        "AI-powered search & discovery",
        "Co-creation workspace",
        "Real-time AI valuation",
        "Priority support",
        "Advanced analytics",
        "Team collaboration (up to 5 users)",
        "Custom branding",
        "API access",
        "Bulk operations",
        "Export capabilities"
      ],
      limitations: []
    },
    {
      name: "Enterprise",
      description: "Complete solution for large organizations and agencies",
      icon: <Crown className="h-6 w-6" />,
      color: "border-purple-500",
      bgColor: "bg-purple-50",
      monthly: convertPrice(500),
      annual: convertPrice(5000),
      popular: false,
      features: [
        "Everything in Professional",
        "White-label solutions",
        "Custom integrations",
        "Dedicated account manager",
        "24/7 phone support",
        "Advanced security features",
        "Custom workflows",
        "Unlimited team members",
        "Advanced reporting",
        "SLA guarantees",
        "Training & onboarding",
        "Legal consultation"
      ],
      limitations: []
    }
  ];

  const addOns = [
    {
      name: "Additional Users",
      description: "Add more team members to your account",
      price: convertPrice(25),
      period: "per user/month"
    },
    {
      name: "Priority Processing",
      description: "Fast-track your IP registrations",
      price: convertPrice(99),
      period: "per registration"
    },
    {
      name: "Legal Consultation",
      description: "1-hour consultation with IP experts",
      price: convertPrice(200),
      period: "per hour"
    },
    {
      name: "Custom Integration",
      description: "Integrate with your existing systems",
      price: convertPrice(2000),
      period: "one-time setup"
    }
  ];

  const faqs = [
    {
      question: "Can I change plans at any time?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately and we'll prorate any billing differences."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, PayPal, bank transfers, and cryptocurrency payments for annual plans."
    },
    {
      question: "Is there a free trial?",
      answer: "Yes! We offer a 14-day free trial for all plans. No credit card required to get started."
    },
    {
      question: "Do you offer discounts for nonprofits?",
      answer: "Yes, we provide 50% discounts for qualified nonprofit organizations and educational institutions."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Navigation />
      
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Ccircle cx="3" cy="3" r="1"/%3E%3C/g%3E%3C/svg%3E')]"></div>
        <div className="relative container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
              Choose Your Perfect Plan
            </h1>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Flexible pricing designed to grow with your intellectual property needs
            </p>
            
            {/* Billing Toggle & Currency Selector */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <div className="flex items-center space-x-4">
                <span className={`${!isAnnual ? 'text-white' : 'text-blue-200'}`}>Monthly</span>
                <Switch 
                  checked={isAnnual} 
                  onCheckedChange={setIsAnnual}
                  className="data-[state=checked]:bg-green-500"
                />
                <span className={`${isAnnual ? 'text-white' : 'text-blue-200'}`}>
                  Annual 
                  <Badge className="ml-2 bg-green-500 text-white">Save 17%</Badge>
                </span>
              </div>
              
              <div className="flex items-center space-x-3">
                <DollarSign className="h-5 w-5 text-blue-200" />
                <Select value={selectedCurrency} onValueChange={setSelectedCurrency}>
                  <SelectTrigger className="w-32 bg-white/10 border-white/20 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {currencies.map(currency => (
                      <SelectItem key={currency.code} value={currency.code}>
                        {currency.code}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Pricing Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative overflow-hidden transition-all duration-300 hover:shadow-2xl ${
                plan.popular 
                  ? 'ring-2 ring-blue-500 shadow-xl scale-105' 
                  : 'hover:scale-105'
              } ${plan.color}`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-center py-2 text-sm font-semibold">
                  Most Popular
                </div>
              )}
              
              <CardHeader className={`${plan.bgColor} ${plan.popular ? 'pt-8' : 'pt-6'} pb-6`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${plan.popular ? 'bg-blue-600 text-white' : 'bg-white'}`}>
                      {plan.icon}
                    </div>
                    <div>
                      <CardTitle className="text-xl font-bold">{plan.name}</CardTitle>
                      <p className="text-sm text-gray-600">{plan.description}</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6">
                  <div className="flex items-baseline">
                    <span className="text-4xl font-bold">
                      {getCurrencySymbol()}{isAnnual ? plan.annual : plan.monthly}
                    </span>
                    <span className="text-gray-600 ml-2">
                      /{isAnnual ? 'year' : 'month'}
                    </span>
                  </div>
                  {isAnnual && (
                    <p className="text-sm text-green-600 mt-1">
                      Save {getCurrencySymbol()}{(plan.monthly * 12) - plan.annual} annually
                    </p>
                  )}
                </div>
              </CardHeader>
              
              <CardContent className="p-6">
                <Button 
                  className={`w-full mb-6 ${
                    plan.popular 
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700' 
                      : 'bg-gray-900 hover:bg-gray-800'
                  }`}
                >
                  {plan.name === 'Enterprise' ? 'Contact Sales' : 'Start Free Trial'}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900">Features included:</h4>
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Add-ons Section */}
        <section className="mb-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Enhance Your Plan</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Customize your experience with additional features and services
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {addOns.map((addon, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">{addon.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{addon.description}</p>
                  <div className="flex items-baseline">
                    <span className="text-2xl font-bold text-blue-600">
                      {getCurrencySymbol()}{addon.price}
                    </span>
                    <span className="text-gray-500 text-sm ml-1">
                      {addon.period}
                    </span>
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    Add to Plan
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Feature Comparison */}
        <section className="mb-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Compare Plans</h2>
            <p className="text-gray-600">See what's included in each plan</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-lg shadow-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4 font-semibold">Features</th>
                  <th className="text-center p-4 font-semibold">Starter</th>
                  <th className="text-center p-4 font-semibold">Professional</th>
                  <th className="text-center p-4 font-semibold">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="p-4 font-medium">IP Registrations</td>
                  <td className="p-4 text-center">Up to 10</td>
                  <td className="p-4 text-center">Unlimited</td>
                  <td className="p-4 text-center">Unlimited</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-4 font-medium">AI-Powered Search</td>
                  <td className="p-4 text-center">Basic</td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-medium">Team Members</td>
                  <td className="p-4 text-center">1</td>
                  <td className="p-4 text-center">5</td>
                  <td className="p-4 text-center">Unlimited</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-4 font-medium">Priority Support</td>
                  <td className="p-4 text-center">-</td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-medium">White-label Solution</td>
                  <td className="p-4 text-center">-</td>
                  <td className="p-4 text-center">-</td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Trust Indicators */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div className="flex flex-col items-center">
                <Shield className="h-12 w-12 text-blue-600 mb-4" />
                <h3 className="font-semibold mb-2">Bank-Level Security</h3>
                <p className="text-gray-600 text-sm">Your IP is protected with enterprise-grade encryption</p>
              </div>
              <div className="flex flex-col items-center">
                <Globe className="h-12 w-12 text-green-600 mb-4" />
                <h3 className="font-semibold mb-2">Global Compliance</h3>
                <p className="text-gray-600 text-sm">Compliant with international IP laws and regulations</p>
              </div>
              <div className="flex flex-col items-center">
                <Users className="h-12 w-12 text-purple-600 mb-4" />
                <h3 className="font-semibold mb-2">10M+ Users Trust Us</h3>
                <p className="text-gray-600 text-sm">Join millions of creators protecting their IP</p>
              </div>
              <div className="flex flex-col items-center">
                <Headphones className="h-12 w-12 text-orange-600 mb-4" />
                <h3 className="font-semibold mb-2">24/7 Support</h3>
                <p className="text-gray-600 text-sm">Expert help whenever you need it</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section>
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-600">Get answers to common questions about our pricing</p>
          </div>
          
          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-3">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">Ready to Get Started?</h3>
            <p className="text-blue-100 mb-8 text-lg max-w-2xl mx-auto">
              Join thousands of creators and businesses who trust IGL Nexus to protect and monetize their intellectual property
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg">
                Start 14-Day Free Trial
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg">
                Schedule a Demo
              </Button>
            </div>
            <p className="text-blue-200 text-sm mt-4">No credit card required • Cancel anytime</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
