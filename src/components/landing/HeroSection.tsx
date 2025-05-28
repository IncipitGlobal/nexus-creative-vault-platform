
import { Button } from "@/components/ui/button";
import { ArrowDown, Star, Settings, User } from "lucide-react";
import { Link } from "react-router-dom";

export function HeroSection() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-100 via-blue-50 to-indigo-100">
        <div className="absolute top-20 left-10 w-20 h-20 bg-purple-300 rounded-full opacity-30 animate-bounce"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-blue-300 rounded-full opacity-40 animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-indigo-300 rounded-full opacity-20 animate-bounce delay-1000"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Star className="h-4 w-4" />
            Trusted by 50K+ Creators Worldwide
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent leading-tight">
            Protect, Manage & Monetize Your Creative Assets
          </h1>
          
          <p className="text-xl lg:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            The world's most comprehensive AI-powered intellectual property platform for artists, creators, brands, and institutions. Register, protect, and collaborate on your creative works globally.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link to="/register">
              <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all">
                Register Your First IP
              </Button>
            </Link>
            <Link to="/ip-browser">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2 hover:bg-gray-50">
                Explore IP Library
              </Button>
            </Link>
          </div>
          
          {/* Key Features Pills */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {[
              "AI-Powered Valuation",
              "Digital Certificates",
              "Global IP Discovery",
              "Co-Creation Tools",
              "Marketplace",
              "Wallet Integration"
            ].map((feature) => (
              <div key={feature} className="bg-white/80 backdrop-blur-sm border border-gray-200 px-4 py-2 rounded-full text-sm font-medium text-gray-700">
                {feature}
              </div>
            ))}
          </div>
          
          {/* Scroll Indicator */}
          <div className="animate-bounce">
            <ArrowDown className="h-6 w-6 text-gray-400 mx-auto" />
          </div>
        </div>
      </div>
    </section>
  );
}
