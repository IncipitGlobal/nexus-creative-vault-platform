
import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Search, Filter, Globe, TrendingUp, Star, Heart, 
  Eye, Download, DollarSign, Users, MapPin, Calendar,
  Palette, Music, Gamepad2, Film, Shirt, Trophy
} from 'lucide-react';

const Marketplace = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('Global');
  const [selectedIndustry, setSelectedIndustry] = useState('All');
  const [selectedOpportunity, setSelectedOpportunity] = useState('All');

  const countries = ['Global', 'United States', 'United Kingdom', 'Germany', 'Japan', 'Canada', 'Australia'];
  const industries = [
    { name: 'All', icon: Globe },
    { name: 'Art', icon: Palette },
    { name: 'Fashion', icon: Shirt },
    { name: 'Sports', icon: Trophy },
    { name: 'Gaming', icon: Gamepad2 },
    { name: 'Music', icon: Music },
    { name: 'Movies', icon: Film }
  ];
  const opportunities = ['All', 'Trading', 'Licensing', 'Royalties', 'Partnerships', 'Affiliates', 'Co-branding', 'E-commerce', 'Retail'];

  const trendingIPs = [
    {
      id: 1,
      title: "Digital Art Collection: Neon Dreams",
      creator: "Alex Chen",
      avatar: "/placeholder.svg",
      image: "/placeholder.svg",
      category: "Art",
      country: "United States",
      price: "$15,000",
      views: 2500,
      likes: 342,
      trending: true,
      opportunity: "Licensing"
    },
    {
      id: 2,
      title: "Fashion Line: Urban Minimalist",
      creator: "Sophie Laurent",
      avatar: "/placeholder.svg",
      image: "/placeholder.svg",
      category: "Fashion",
      country: "France",
      price: "$25,000",
      views: 1800,
      likes: 298,
      trending: true,
      opportunity: "Co-branding"
    },
    {
      id: 3,
      title: "Game Character Design: Cyber Warriors",
      creator: "Yuki Tanaka",
      avatar: "/placeholder.svg",
      image: "/placeholder.svg",
      category: "Gaming",
      country: "Japan",
      price: "$40,000",
      views: 3200,
      likes: 456,
      trending: true,
      opportunity: "Trading"
    }
  ];

  const opportunities_listings = [
    {
      id: 1,
      title: "Seeking Fashion Designer for Sustainable Clothing Line",
      company: "EcoWear Global",
      logo: "/placeholder.svg",
      type: "Partnership",
      budget: "$50,000 - $100,000",
      location: "Remote",
      deadline: "30 days",
      description: "Looking for innovative designers to create eco-friendly fashion line with global appeal.",
      tags: ["Fashion", "Sustainability", "Global"]
    },
    {
      id: 2,
      title: "Music Licensing for Commercial Campaign",
      company: "BrandForward",
      logo: "/placeholder.svg",
      type: "Licensing",
      budget: "$10,000 - $25,000",
      location: "United States",
      deadline: "15 days",
      description: "Need original music compositions for upcoming advertising campaign.",
      tags: ["Music", "Commercial", "Advertising"]
    },
    {
      id: 3,
      title: "Art Collection for Hotel Chain",
      company: "Luxury Stays International",
      logo: "/placeholder.svg",
      type: "Royalties",
      budget: "$75,000+",
      location: "Europe",
      deadline: "45 days",
      description: "Seeking contemporary art pieces for luxury hotel properties across Europe.",
      tags: ["Art", "Hospitality", "Luxury"]
    }
  ];

  const getIndustryIcon = (industry: string) => {
    const industryData = industries.find(i => i.name === industry);
    return industryData ? industryData.icon : Globe;
  };

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-700 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                AI-Driven <span className="text-blue-200">Marketplace</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
                Discover trending intellectual property across 195+ countries and connect with global opportunities
              </p>
              
              {/* Search Section */}
              <div className="max-w-4xl mx-auto space-y-4">
                <div className="relative">
                  <Search className="absolute left-4 top-3 h-5 w-5 text-gray-400" />
                  <Input
                    placeholder="Search by IP title, creator, or industry..."
                    className="pl-12 pr-4 py-3 text-lg bg-white/10 backdrop-blur-sm border-white/20 text-white placeholder-blue-200"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                
                {/* Quick Filters */}
                <div className="flex flex-wrap justify-center gap-4">
                  <select 
                    className="bg-white/10 backdrop-blur-sm border-white/20 text-white rounded-lg px-4 py-2"
                    value={selectedCountry}
                    onChange={(e) => setSelectedCountry(e.target.value)}
                  >
                    {countries.map(country => (
                      <option key={country} value={country} className="text-gray-900">{country}</option>
                    ))}
                  </select>
                  
                  <select 
                    className="bg-white/10 backdrop-blur-sm border-white/20 text-white rounded-lg px-4 py-2"
                    value={selectedIndustry}
                    onChange={(e) => setSelectedIndustry(e.target.value)}
                  >
                    {industries.map(industry => (
                      <option key={industry.name} value={industry.name} className="text-gray-900">{industry.name}</option>
                    ))}
                  </select>
                  
                  <select 
                    className="bg-white/10 backdrop-blur-sm border-white/20 text-white rounded-lg px-4 py-2"
                    value={selectedOpportunity}
                    onChange={(e) => setSelectedOpportunity(e.target.value)}
                  >
                    {opportunities.map(opp => (
                      <option key={opp} value={opp} className="text-gray-900">{opp}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Industry Verticals */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center mb-8">Industry Verticals</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {industries.slice(1).map((industry) => {
                const Icon = industry.icon;
                return (
                  <Card 
                    key={industry.name} 
                    className="text-center hover:shadow-lg transition-shadow cursor-pointer group"
                  >
                    <CardContent className="p-6">
                      <Icon className="h-12 w-12 mx-auto mb-3 text-blue-600 group-hover:text-purple-600 transition-colors" />
                      <h3 className="font-semibold">{industry.name}</h3>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Trending IPs */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold flex items-center">
                <TrendingUp className="h-8 w-8 mr-3 text-orange-500" />
                Trending IPs
              </h2>
              <Button variant="outline">View All</Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trendingIPs.map((ip) => (
                <Card key={ip.id} className="overflow-hidden hover:shadow-xl transition-shadow group cursor-pointer">
                  <div className="relative">
                    <img 
                      src={ip.image} 
                      alt={ip.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-orange-500 text-white">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        Trending
                      </Badge>
                    </div>
                    <div className="absolute top-3 right-3">
                      <Button size="sm" variant="ghost" className="bg-white/80 hover:bg-white">
                        <Heart className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="absolute bottom-3 right-3">
                      <Badge variant="secondary">{ip.opportunity}</Badge>
                    </div>
                  </div>
                  
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline">{ip.category}</Badge>
                      <div className="flex items-center text-sm text-gray-500">
                        <MapPin className="w-3 h-3 mr-1" />
                        {ip.country}
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-bold mb-2 group-hover:text-blue-600 transition-colors">
                      {ip.title}
                    </h3>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={ip.avatar} />
                          <AvatarFallback>{ip.creator.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm font-medium">{ip.creator}</span>
                      </div>
                      <span className="text-lg font-bold text-green-600">{ip.price}</span>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center space-x-4">
                        <span className="flex items-center">
                          <Eye className="w-4 h-4 mr-1" />
                          {ip.views}
                        </span>
                        <span className="flex items-center">
                          <Heart className="w-4 h-4 mr-1" />
                          {ip.likes}
                        </span>
                      </div>
                      <Button size="sm" className="bg-gradient-to-r from-blue-600 to-purple-600">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Opportunities Listings */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold flex items-center">
                <DollarSign className="h-8 w-8 mr-3 text-green-500" />
                Collaboration Opportunities
              </h2>
              <Button variant="outline">Post Opportunity</Button>
            </div>
            
            <div className="space-y-6">
              {opportunities_listings.map((opportunity) => (
                <Card key={opportunity.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4 flex-1">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src={opportunity.logo} />
                          <AvatarFallback>{opportunity.company.charAt(0)}</AvatarFallback>
                        </Avatar>
                        
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-xl font-bold">{opportunity.title}</h3>
                            <Badge className="bg-green-100 text-green-800">{opportunity.type}</Badge>
                          </div>
                          
                          <p className="text-gray-600 mb-3">{opportunity.company}</p>
                          <p className="text-gray-700 mb-4">{opportunity.description}</p>
                          
                          <div className="flex flex-wrap gap-2 mb-4">
                            {opportunity.tags.map((tag) => (
                              <Badge key={tag} variant="secondary">{tag}</Badge>
                            ))}
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                            <div className="flex items-center">
                              <DollarSign className="w-4 h-4 mr-2" />
                              {opportunity.budget}
                            </div>
                            <div className="flex items-center">
                              <MapPin className="w-4 h-4 mr-2" />
                              {opportunity.location}
                            </div>
                            <div className="flex items-center">
                              <Calendar className="w-4 h-4 mr-2" />
                              {opportunity.deadline}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col space-y-2">
                        <Button className="bg-gradient-to-r from-blue-600 to-purple-600">
                          Apply Now
                        </Button>
                        <Button variant="outline">
                          Learn More
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Global Statistics */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-center mb-8">Global Marketplace Statistics</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">195+</div>
                <div className="text-blue-200">Countries</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">$2.5B+</div>
                <div className="text-blue-200">Total IP Value</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">50K+</div>
                <div className="text-blue-200">Active IPs</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">25K+</div>
                <div className="text-blue-200">Creators</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Marketplace;
