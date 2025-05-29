
import React, { useState } from 'react';
import { Navigation } from "@/components/Navigation";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Search, 
  Filter, 
  Globe, 
  TrendingUp, 
  Star, 
  Heart, 
  Eye, 
  DollarSign, 
  Users, 
  Zap,
  ArrowRight,
  MapPin,
  Calendar,
  Award,
  ShoppingCart,
  Handshake,
  Briefcase,
  Store,
  Percent
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Marketplace = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('all');
  const [selectedIndustry, setSelectedIndustry] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  const countries = [
    'all', 'United States', 'United Kingdom', 'Canada', 'Germany', 'France', 
    'Japan', 'Australia', 'Brazil', 'India', 'China', 'South Korea'
  ];

  const industries = [
    'all', 'Art', 'Fashion', 'Sports', 'Gaming', 'Music', 'Movies', 
    'Technology', 'Literature', 'Photography', 'Design', 'Entertainment'
  ];

  const opportunityTypes = [
    'all', 'Trading', 'Licensing', 'Royalties', 'Partnerships', 
    'Affiliates', 'Co-branding', 'E-commerce', 'Retail Stores'
  ];

  const trendingIPs = [
    {
      id: 1,
      title: "Digital Art Collection: Neon Dreams",
      creator: "Alex Chen",
      country: "United States",
      industry: "Art",
      price: "$25,000",
      type: "Licensing",
      description: "Futuristic digital art collection with global appeal",
      thumbnail: "https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=400",
      trending: true,
      featured: true,
      views: 12500,
      likes: 890,
      rating: 4.9,
      tags: ["Digital Art", "NFT", "Futuristic"],
      opportunities: ["Licensing", "Co-branding", "E-commerce"]
    },
    {
      id: 2,
      title: "Fashion Brand: Urban Streetwear",
      creator: "Emma Rodriguez",
      country: "United Kingdom",
      industry: "Fashion",
      price: "$50,000",
      type: "Partnership",
      description: "Trendy streetwear brand with international recognition",
      thumbnail: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400",
      trending: true,
      featured: false,
      views: 8900,
      likes: 654,
      rating: 4.7,
      tags: ["Fashion", "Streetwear", "Brand"],
      opportunities: ["Partnership", "Retail Stores", "Licensing"]
    },
    {
      id: 3,
      title: "Gaming IP: Space Adventure",
      creator: "Team Galaxy",
      country: "Canada",
      industry: "Gaming",
      price: "$75,000",
      type: "Royalties",
      description: "Popular indie game with expansion opportunities",
      thumbnail: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400",
      trending: false,
      featured: true,
      views: 15600,
      likes: 1200,
      rating: 4.8,
      tags: ["Gaming", "Indie", "Adventure"],
      opportunities: ["Royalties", "Licensing", "E-commerce"]
    }
  ];

  const marketplaceStats = {
    totalAssets: "2.5M+",
    totalValue: "$8.7B",
    activeCountries: "195",
    monthlyTransactions: "45K"
  };

  const featuredOpportunities = [
    {
      title: "Global Music Licensing Deal",
      description: "Exclusive licensing opportunity for a chart-topping music catalog",
      value: "$2.5M",
      type: "Licensing",
      deadline: "30 days",
      applicants: 45
    },
    {
      title: "Sports Brand Partnership",
      description: "Co-branding opportunity with international sports equipment manufacturer",
      value: "$1.8M",
      type: "Partnership",
      deadline: "15 days",
      applicants: 23
    },
    {
      title: "Movie Merchandise Rights",
      description: "Retail distribution rights for blockbuster movie merchandise",
      value: "$3.2M",
      type: "E-commerce",
      deadline: "45 days",
      applicants: 67
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Trading': return <ShoppingCart className="h-4 w-4" />;
      case 'Licensing': return <Award className="h-4 w-4" />;
      case 'Royalties': return <Percent className="h-4 w-4" />;
      case 'Partnership': return <Handshake className="h-4 w-4" />;
      case 'Affiliates': return <Users className="h-4 w-4" />;
      case 'Co-branding': return <Briefcase className="h-4 w-4" />;
      case 'E-commerce': return <Store className="h-4 w-4" />;
      case 'Retail Stores': return <Store className="h-4 w-4" />;
      default: return <DollarSign className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Trading': return 'bg-blue-100 text-blue-800';
      case 'Licensing': return 'bg-green-100 text-green-800';
      case 'Royalties': return 'bg-purple-100 text-purple-800';
      case 'Partnership': return 'bg-orange-100 text-orange-800';
      case 'Affiliates': return 'bg-pink-100 text-pink-800';
      case 'Co-branding': return 'bg-indigo-100 text-indigo-800';
      case 'E-commerce': return 'bg-yellow-100 text-yellow-800';
      case 'Retail Stores': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Navigation />
      
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Ccircle cx="3" cy="3" r="1"/%3E%3C/g%3E%3C/svg%3E')]"></div>
        <div className="relative container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
              AI-Driven Global Marketplace
            </h1>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Discover, trade, and monetize intellectual property across 195+ countries with AI-powered matching and valuation
            </p>
            
            {/* Search Bar */}
            <div className="max-w-3xl mx-auto">
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-6 w-6 text-gray-400 group-hover:text-blue-400 transition-colors" />
                <Input
                  placeholder="Search IP assets, opportunities, or creators..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-14 py-6 text-lg bg-white/10 backdrop-blur-sm border-white/20 text-white placeholder-gray-300 focus:bg-white/20 transition-all"
                />
                <Button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 hover:bg-blue-700 px-8">
                  Search
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-200">{marketplaceStats.totalAssets}</div>
                <div className="text-sm text-gray-300">Total Assets</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-200">{marketplaceStats.totalValue}</div>
                <div className="text-sm text-gray-300">Market Value</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-indigo-200">{marketplaceStats.activeCountries}</div>
                <div className="text-sm text-gray-300">Countries</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-200">{marketplaceStats.monthlyTransactions}</div>
                <div className="text-sm text-gray-300">Monthly Deals</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Advanced Filters */}
        <Card className="mb-8 shadow-lg border-0">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                <SelectTrigger>
                  <Globe className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Select Country" />
                </SelectTrigger>
                <SelectContent>
                  {countries.map(country => (
                    <SelectItem key={country} value={country}>
                      {country === 'all' ? 'All Countries' : country}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
                <SelectTrigger>
                  <Briefcase className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Select Industry" />
                </SelectTrigger>
                <SelectContent>
                  {industries.map(industry => (
                    <SelectItem key={industry} value={industry}>
                      {industry === 'all' ? 'All Industries' : industry}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger>
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Opportunity Type" />
                </SelectTrigger>
                <SelectContent>
                  {opportunityTypes.map(type => (
                    <SelectItem key={type} value={type}>
                      {type === 'all' ? 'All Types' : type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                <Zap className="h-4 w-4 mr-2" />
                AI Match
              </Button>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="trending" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:grid-cols-4">
            <TabsTrigger value="trending" className="flex items-center">
              <TrendingUp className="h-4 w-4 mr-2" />
              Trending
            </TabsTrigger>
            <TabsTrigger value="opportunities" className="flex items-center">
              <Handshake className="h-4 w-4 mr-2" />
              Opportunities
            </TabsTrigger>
            <TabsTrigger value="new-listings" className="flex items-center">
              <Star className="h-4 w-4 mr-2" />
              New Listings
            </TabsTrigger>
            <TabsTrigger value="featured" className="flex items-center">
              <Award className="h-4 w-4 mr-2" />
              Featured
            </TabsTrigger>
          </TabsList>

          <TabsContent value="trending" className="space-y-8">
            {/* Featured Opportunities Banner */}
            <section>
              <h2 className="text-2xl font-bold mb-6">Featured Opportunities</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {featuredOpportunities.map((opportunity, index) => (
                  <Card key={index} className="border-0 bg-gradient-to-br from-blue-50 to-purple-50 hover:shadow-lg transition-all">
                    <CardContent className="p-6">
                      <Badge className={`mb-3 ${getTypeColor(opportunity.type)}`}>
                        {getTypeIcon(opportunity.type)}
                        <span className="ml-1">{opportunity.type}</span>
                      </Badge>
                      <h3 className="font-bold text-lg mb-2">{opportunity.title}</h3>
                      <p className="text-gray-600 mb-4">{opportunity.description}</p>
                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-500">Value:</span>
                          <span className="font-semibold text-green-600">{opportunity.value}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-500">Deadline:</span>
                          <span className="text-sm">{opportunity.deadline}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-500">Applicants:</span>
                          <span className="text-sm">{opportunity.applicants}</span>
                        </div>
                      </div>
                      <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600">
                        Apply Now
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Trending IPs */}
            <section>
              <h2 className="text-2xl font-bold mb-6">Trending IP Assets</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                {trendingIPs.map((ip) => (
                  <Card key={ip.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-0 bg-white">
                    <div className="relative">
                      <img 
                        src={ip.thumbnail} 
                        alt={ip.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <div className="absolute top-3 left-3 flex gap-2">
                        {ip.trending && (
                          <Badge className="bg-orange-600">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            Trending
                          </Badge>
                        )}
                        {ip.featured && (
                          <Badge className="bg-purple-600">
                            <Award className="h-3 w-3 mr-1" />
                            Featured
                          </Badge>
                        )}
                      </div>
                      <div className="absolute top-3 right-3">
                        <Button size="sm" variant="secondary" className="h-8 w-8 p-0 bg-white/90 hover:bg-white">
                          <Heart className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="absolute bottom-3 right-3">
                        <Badge className="bg-black/70 text-white">
                          <DollarSign className="h-3 w-3 mr-1" />
                          {ip.price}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <Badge variant="outline">{ip.industry}</Badge>
                        <div className="flex items-center">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                          <span className="text-sm">{ip.rating}</span>
                        </div>
                      </div>
                      
                      <Link to={`/ip/${ip.id}`}>
                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                          {ip.title}
                        </h3>
                      </Link>
                      
                      <p className="text-gray-600 mb-3">{ip.description}</p>
                      
                      <div className="flex items-center mb-4 text-sm text-gray-500">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span className="mr-4">{ip.country}</span>
                        <Eye className="h-4 w-4 mr-1" />
                        <span>{ip.views.toLocaleString()} views</span>
                      </div>
                      
                      <div className="flex flex-wrap gap-1 mb-4">
                        {ip.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      
                      <div className="space-y-2 mb-4">
                        <p className="text-sm font-medium text-gray-700">Available Opportunities:</p>
                        <div className="flex flex-wrap gap-1">
                          {ip.opportunities.map((opp) => (
                            <Badge key={opp} className={`text-xs ${getTypeColor(opp)}`}>
                              {getTypeIcon(opp)}
                              <span className="ml-1">{opp}</span>
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Link to={`/ip/${ip.id}`} className="flex-1">
                          <Button variant="outline" className="w-full">
                            View Details
                          </Button>
                        </Link>
                        <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                          <Handshake className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </TabsContent>

          <TabsContent value="opportunities" className="space-y-6">
            <div className="text-center py-20">
              <Handshake className="h-16 w-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Collaboration Opportunities</h3>
              <p className="text-gray-600 mb-6">Discover partnership, licensing, and co-branding opportunities</p>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600">
                Explore Opportunities
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="new-listings" className="space-y-6">
            <div className="text-center py-20">
              <Star className="h-16 w-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">New IP Listings</h3>
              <p className="text-gray-600 mb-6">Fresh intellectual property assets just added to the marketplace</p>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600">
                View New Listings
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="featured" className="space-y-6">
            <div className="text-center py-20">
              <Award className="h-16 w-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Featured IP Assets</h3>
              <p className="text-gray-600 mb-6">Premium intellectual property with verified authenticity and high market value</p>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600">
                Browse Featured
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Marketplace;
