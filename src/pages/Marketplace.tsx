import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Navigation } from "@/components/Navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Star, Eye, Heart, Search, Filter, SortAsc, Grid3X3, List, TrendingUp, Award, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const Marketplace = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState([0, 20000]);
  const [sortBy, setSortBy] = useState("recent");
  const [viewMode, setViewMode] = useState("grid");

  const listings = [
    {
      id: "1",
      title: "Digital Art Collection - Abstract Series",
      price: 15000,
      priceDisplay: "$15,000",
      category: "Digital Art",
      rating: 4.8,
      views: 1250,
      likes: 89,
      seller: "ArtistStudio",
      thumbnail: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400",
      trending: true,
      featured: false,
      date: "2024-01-15",
      description: "Stunning abstract digital art perfect for modern spaces and tech applications.",
      aiScore: 92
    },
    {
      id: "2",
      title: "Mobile App UI Design Patent",
      price: 8500,
      priceDisplay: "$8,500",
      category: "Design",
      rating: 4.9,
      views: 890,
      likes: 67,
      seller: "TechDesign Co",
      thumbnail: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=400",
      trending: false,
      featured: true,
      date: "2024-02-10",
      description: "Innovative UI design system with modern components and guidelines.",
      aiScore: 89
    },
    {
      id: "3",
      title: "Music Composition Rights",
      price: 12000,
      priceDisplay: "$12,000",
      category: "Music",
      rating: 4.7,
      views: 2100,
      likes: 156,
      seller: "SoundWave Studios",
      thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400",
      trending: true,
      featured: false,
      date: "2024-01-28",
      description: "Original music compositions perfect for film, gaming, and commercial use.",
      aiScore: 88
    },
    {
      id: "4",
      title: "Photography Series: Urban Landscapes",
      price: 5500,
      priceDisplay: "$5,500",
      category: "Photography",
      rating: 4.6,
      views: 1800,
      likes: 142,
      seller: "PhotoVision",
      thumbnail: "https://images.unsplash.com/photo-1500673922987-e212871fec22?w=400",
      trending: false,
      featured: true,
      date: "2024-02-05",
      description: "Professional urban photography collection capturing city life and architecture.",
      aiScore: 85
    },
    {
      id: "5",
      title: "Novel: The Last Symphony",
      price: 18000,
      priceDisplay: "$18,000",
      category: "Literature",
      rating: 4.8,
      views: 950,
      likes: 98,
      seller: "Literary Works",
      thumbnail: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400",
      trending: false,
      featured: false,
      date: "2024-03-01",
      description: "Compelling novel about music, passion, and human emotion.",
      aiScore: 94
    },
    {
      id: "6",
      title: "3D Animation Assets",
      price: 7200,
      priceDisplay: "$7,200",
      category: "Animation",
      rating: 4.5,
      views: 1650,
      likes: 203,
      seller: "AnimationPro",
      thumbnail: "https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=400",
      trending: true,
      featured: false,
      date: "2024-02-20",
      description: "High-quality 3D animation assets for games, films, and interactive media.",
      aiScore: 87
    }
  ];

  const categories = ["all", "Digital Art", "Design", "Music", "Photography", "Literature", "Animation"];
  const sortOptions = [
    { value: "recent", label: "Most Recent" },
    { value: "popular", label: "Most Popular" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "trending", label: "Trending" },
    { value: "ai-score", label: "AI Score" }
  ];

  // Filter and sort logic
  const filteredListings = listings
    .filter(listing => {
      const matchesSearch = listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           listing.seller.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           listing.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "all" || listing.category === selectedCategory;
      const matchesPrice = listing.price >= priceRange[0] && listing.price <= priceRange[1];
      
      return matchesSearch && matchesCategory && matchesPrice;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "popular":
          return (b.views + b.likes) - (a.views + a.likes);
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "trending":
          return b.trending ? 1 : -1;
        case "ai-score":
          return b.aiScore - a.aiScore;
        default:
          return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
    });

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      <Navigation />
      
      <main className="pt-20">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">
              IP Marketplace
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover, buy, and sell intellectual property assets in a secure, global marketplace
            </p>
          </div>

          {/* Search and Filter Section */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search IP assets, creators, or descriptions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full md:w-48">
                  <SortAsc className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map(option => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="flex gap-2">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap gap-4">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>
                      {category === "all" ? "All Categories" : category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="flex items-center gap-2 min-w-48">
                <span className="text-sm font-medium whitespace-nowrap">Price: ${priceRange[0]} - ${priceRange[1]}</span>
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  max={25000}
                  step={500}
                  className="flex-1"
                />
              </div>

              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                  setPriceRange([0, 20000]);
                }}
              >
                Reset Filters
              </Button>
            </div>
          </div>

          {/* Results Counter */}
          <div className="mb-6">
            <p className="text-gray-600">
              Showing {filteredListings.length} of {listings.length} IP assets
            </p>
          </div>

          <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" : "space-y-6"}>
            {filteredListings.map((listing) => (
              viewMode === "grid" ? (
                <Card key={listing.id} className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
                  <div className="relative">
                    <img 
                      src={listing.thumbnail} 
                      alt={listing.title}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <div className="absolute top-2 right-2 flex gap-1">
                      <Button 
                        size="sm" 
                        variant="secondary"
                        className="h-8 w-8 p-0 bg-white/90 hover:bg-white"
                      >
                        <Heart className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="absolute bottom-2 left-2 flex gap-1">
                      <Badge className={listing.featured ? "bg-green-600" : listing.trending ? "bg-orange-600" : "bg-blue-600"}>
                        {listing.featured && <Award className="h-3 w-3 mr-1" />}
                        {listing.trending && <TrendingUp className="h-3 w-3 mr-1" />}
                        {listing.featured ? "Featured" : listing.trending ? "Trending" : listing.category}
                      </Badge>
                    </div>
                    
                    {/* AI Score Badge */}
                    <div className="absolute top-2 left-2">
                      <Badge className="bg-gradient-to-r from-purple-500 to-blue-500">
                        <Zap className="h-3 w-3 mr-1" />
                        AI {listing.aiScore}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary">{listing.category}</Badge>
                      <div className="text-2xl font-bold text-green-600">{listing.priceDisplay}</div>
                    </div>
                    
                    <Link to={`/ip/${listing.id}`}>
                      <CardTitle className="text-lg mb-2 line-clamp-2 group-hover:text-purple-600 transition-colors">
                        {listing.title}
                      </CardTitle>
                    </Link>
                    
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{listing.description}</p>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <span>by {listing.seller}</span>
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-yellow-400 mr-1" />
                          {listing.rating}
                        </div>
                        <div className="flex items-center">
                          <Eye className="h-4 w-4 mr-1" />
                          {listing.views}
                        </div>
                        <div className="flex items-center">
                          <Heart className="h-4 w-4 mr-1" />
                          {listing.likes}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Link to={`/ip/${listing.id}`} className="flex-1">
                        <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-300">
                          View Details
                        </Button>
                      </Link>
                      <Button variant="outline">
                        <Heart className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                // List View
                <Card key={listing.id} className="group hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex gap-6">
                      <div className="relative">
                        <img 
                          src={listing.thumbnail} 
                          alt={listing.title}
                          className="w-32 h-24 object-cover rounded-lg"
                        />
                        <div className="absolute top-1 left-1">
                          <Badge className="bg-gradient-to-r from-purple-500 to-blue-500 text-xs">
                            <Zap className="h-2 w-2 mr-1" />
                            {listing.aiScore}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Link to={`/ip/${listing.id}`}>
                                <h3 className="text-xl font-semibold group-hover:text-purple-600 transition-colors">
                                  {listing.title}
                                </h3>
                              </Link>
                              {listing.featured && <Badge className="bg-green-600 text-xs"><Award className="h-3 w-3 mr-1" />Featured</Badge>}
                              {listing.trending && <Badge className="bg-orange-600 text-xs"><TrendingUp className="h-3 w-3 mr-1" />Trending</Badge>}
                            </div>
                            
                            <p className="text-gray-600 mb-3 line-clamp-2">{listing.description}</p>
                            
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                              <Badge variant="secondary">{listing.category}</Badge>
                              <span>by {listing.seller}</span>
                              <div className="flex items-center">
                                <Star className="h-4 w-4 text-yellow-400 mr-1" />
                                {listing.rating}
                              </div>
                              <div className="flex items-center">
                                <Eye className="h-4 w-4 mr-1" />
                                {listing.views}
                              </div>
                              <div className="flex items-center">
                                <Heart className="h-4 w-4 mr-1" />
                                {listing.likes}
                              </div>
                            </div>
                          </div>
                          
                          <div className="text-right ml-6">
                            <div className="text-2xl font-bold text-green-600 mb-3">{listing.priceDisplay}</div>
                            <div className="flex gap-2">
                              <Link to={`/ip/${listing.id}`}>
                                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-300">
                                  View Details
                                </Button>
                              </Link>
                              <Button variant="outline" size="sm">
                                <Heart className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Marketplace;
