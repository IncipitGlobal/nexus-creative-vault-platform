
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings, Star, User, Wallet, Book, Image } from "lucide-react";

export function FeatureHighlights() {
  const features = [
    {
      icon: Settings,
      title: "IP Registration",
      description: "Register copyrights, trademarks, and creative assets with AI-powered originality checking and global conflict detection.",
      color: "text-purple-600"
    },
    {
      icon: Star,
      title: "Digital Certificates",
      description: "Generate tamper-proof digital certificates with hash generation, QR codes, and public verification portals.",
      color: "text-blue-600"
    },
    {
      icon: User,
      title: "Global IP Discovery",
      description: "Browse and discover intellectual property from creators worldwide with advanced search and AI recommendations.",
      color: "text-indigo-600"
    },
    {
      icon: Wallet,
      title: "Co-Creation Tools",
      description: "Collaborate on projects with revenue sharing, real-time feedback, and automated agreement generation.",
      color: "text-green-600"
    },
    {
      icon: Book,
      title: "AI Market Valuation",
      description: "Get real-time valuations powered by performance metrics, market intelligence, and social sentiment analysis.",
      color: "text-orange-600"
    },
    {
      icon: Image,
      title: "Integrated Marketplace",
      description: "License, sell, and monetize your creative works with flexible licensing models and automated royalty distribution.",
      color: "text-pink-600"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
            Everything You Need for IP Management
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From registration to monetization, our comprehensive platform handles every aspect of intellectual property management with cutting-edge AI technology.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300 border-0 shadow-md">
              <CardHeader>
                <div className={`w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center mb-4`}>
                  <feature.icon className={`h-6 w-6 ${feature.color}`} />
                </div>
                <CardTitle className="text-xl font-bold text-gray-900">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
