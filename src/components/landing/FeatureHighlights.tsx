
import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  Award, 
  Globe, 
  Users, 
  TrendingUp, 
  ShoppingCart,
  FileText,
  Certificate,
  Search,
  Handshake,
  Calculator,
  Store
} from "lucide-react";
import FeatureModal from "@/components/modals/FeatureModal";

const FeatureHighlights = () => {
  const [selectedFeature, setSelectedFeature] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const features = [
    {
      title: "IP Registration",
      description: "Secure blockchain-powered intellectual property registration with global recognition",
      icon: <FileText className="h-8 w-8 text-white" />,
      color: "bg-gradient-to-br from-blue-500 to-blue-600",
      features: [
        "Blockchain-verified timestamps",
        "Global legal recognition",
        "Automated certificate generation",
        "Multi-format file support",
        "Priority examination process",
        "International filing assistance"
      ],
      pricing: {
        basic: "$99/registration",
        pro: "$199/month",
        enterprise: "Custom pricing"
      },
      benefits: [
        "Legal protection worldwide",
        "Instant verification",
        "Reduced filing time by 80%",
        "24/7 support",
        "Audit trail maintenance"
      ],
      testimonial: {
        text: "Reduced our IP filing time from months to days. The blockchain verification gives us complete confidence.",
        author: "Sarah Johnson",
        company: "Creative Studios Inc."
      }
    },
    {
      title: "Digital Certificates",
      description: "AI-verified digital certificates with tamper-proof blockchain authentication",
      icon: <Certificate className="h-8 w-8 text-white" />,
      color: "bg-gradient-to-br from-purple-500 to-purple-600",
      features: [
        "Tamper-proof authentication",
        "QR code verification",
        "Digital signature integration",
        "Batch certificate generation",
        "Custom branding options",
        "API integration support"
      ],
      pricing: {
        basic: "$49/certificate",
        pro: "$149/month",
        enterprise: "Volume discounts"
      },
      benefits: [
        "Instant verification",
        "Fraud prevention",
        "Global acceptance",
        "Cost reduction by 70%",
        "Environmental friendly"
      ]
    },
    {
      title: "Global IP Discovery",
      description: "AI-powered search across 195+ countries with advanced filtering and matching",
      icon: <Search className="h-8 w-8 text-white" />,
      color: "bg-gradient-to-br from-green-500 to-green-600",
      features: [
        "AI-powered search algorithms",
        "195+ country coverage",
        "Real-time market data",
        "Advanced filtering options",
        "Similarity detection",
        "Market trend analysis"
      ],
      pricing: {
        basic: "$79/month",
        pro: "$299/month",
        enterprise: "Custom solutions"
      },
      benefits: [
        "Find opportunities faster",
        "Avoid IP conflicts",
        "Market intelligence",
        "Competitive analysis",
        "Investment guidance"
      ]
    },
    {
      title: "Co-Creation Tools",
      description: "Collaborative workspace for multi-creator projects with rights management",
      icon: <Handshake className="h-8 w-8 text-white" />,
      color: "bg-gradient-to-br from-orange-500 to-orange-600",
      features: [
        "Real-time collaboration",
        "Rights management system",
        "Version control",
        "Revenue sharing automation",
        "Contract templates",
        "Dispute resolution tools"
      ],
      pricing: {
        basic: "$59/project",
        pro: "$199/month",
        enterprise: "Team licensing"
      },
      benefits: [
        "Streamlined collaboration",
        "Automated agreements",
        "Fair revenue distribution",
        "Legal compliance",
        "Project tracking"
      ]
    },
    {
      title: "AI Market Valuation",
      description: "Real-time IP valuation using advanced AI algorithms and market data",
      icon: <Calculator className="h-8 w-8 text-white" />,
      color: "bg-gradient-to-br from-indigo-500 to-indigo-600",
      features: [
        "Real-time valuation updates",
        "Market trend analysis",
        "Comparable sales data",
        "Risk assessment",
        "Portfolio optimization",
        "Investment recommendations"
      ],
      pricing: {
        basic: "$99/valuation",
        pro: "$399/month",
        enterprise: "Portfolio pricing"
      },
      benefits: [
        "Accurate market pricing",
        "Investment insights",
        "Portfolio optimization",
        "Risk mitigation",
        "Strategic planning"
      ]
    },
    {
      title: "Integrated Marketplace",
      description: "Global trading platform for IP assets with secure transactions",
      icon: <Store className="h-8 w-8 text-white" />,
      color: "bg-gradient-to-br from-pink-500 to-pink-600",
      features: [
        "Global asset marketplace",
        "Secure escrow system",
        "Multi-currency support",
        "Due diligence tools",
        "Transaction history",
        "Market analytics"
      ],
      pricing: {
        basic: "3% transaction fee",
        pro: "2% transaction fee",
        enterprise: "Negotiated rates"
      },
      benefits: [
        "Global reach",
        "Secure transactions",
        "Fair pricing",
        "Market liquidity",
        "Professional network"
      ]
    }
  ];

  const handleFeatureClick = (feature: any) => {
    setSelectedFeature(feature);
    setIsModalOpen(true);
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-200">
            Comprehensive Platform
          </Badge>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Everything You Need For IP Management
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From registration to monetization, our AI-powered platform provides complete intellectual property lifecycle management
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-2xl transition-all duration-300 cursor-pointer border-0 overflow-hidden"
              onClick={() => handleFeatureClick(feature)}
            >
              <CardContent className="p-0">
                <div className={`${feature.color} p-6 text-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent"></div>
                  <div className="relative z-10">
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-4 line-clamp-2">{feature.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-blue-600 font-medium group-hover:text-blue-700 transition-colors">
                      Learn More →
                    </span>
                    <div className="flex items-center">
                      <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                      <span className="text-sm text-gray-500">Popular</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Transform Your IP Management?</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Join over 10,000 creators and businesses who trust IGL Nexus to protect and monetize their intellectual property
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors">
                Start Free Trial
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-lg font-semibold transition-colors">
                Schedule Demo
              </button>
            </div>
          </div>
        </div>
      </div>

      <FeatureModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        feature={selectedFeature}
      />
    </section>
  );
};

export default FeatureHighlights;
