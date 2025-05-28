
import { useState } from "react";
import { Link } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { 
  Search, 
  Filter, 
  Heart, 
  Bookmark, 
  Star, 
  MapPin, 
  Calendar, 
  DollarSign, 
  User, 
  Eye,
  TrendingUp,
  Zap,
  Award,
  Grid3X3,
  List,
  SortAsc
} from "lucide-react";

const IPBrowser = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [selectedCountry, setSelectedCountry] = useState("all");
  const [sortBy, setSortBy] = useState("recent");
  const [viewMode, setViewMode] = useState("grid");
  const [likedItems, setLikedItems] = useState<number[]>([]);
  const [bookmarkedItems, setBookmarkedItems] = useState<number[]>([]);

  // Enhanced mock data for IP listings
  const mockIPs = [
    {
      id: 1,
      title: "Digital Art Collection: Urban Dreams",
      creator: {
        name: "Alex Chen",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
        verified: true,
        rating: 4.9
      },
      category: "Art",
      price: 2500,
      country: "USA",
      date: "2024-01-15",
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400",
      views: 1234,
      likes: 89,
      bookmarks: 34,
      license: "Commercial",
      trending: true,
      featured: false,
      description: "A stunning collection of urban-inspired digital artwork featuring cityscapes and modern architecture.",
      tags: ["Urban", "Digital", "Cityscape"],
      aiScore: 92
    },
    {
      id: 2,
      title: "Indie Music Album: Midnight Echoes",
      creator: {
        name: "Sarah Johnson",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100",
        verified: true,
        rating: 4.7
      },
      category: "Music",
      price: 5000,
      country: "UK",
      date: "2024-02-10",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400",
      views: 2156,
      likes: 167,
      bookmarks: 78,
      license: "Exclusive",
      trending: true,
      featured: true,
      description: "A haunting collection of indie tracks perfect for film soundtracks and atmospheric content.",
      tags: ["Indie", "Atmospheric", "Soundtrack"],
      aiScore: 88
    },
    {
      id: 3,
      title: "Photography Series: Nature's Patterns",
      creator: {
        name: "Michael Torres",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
        verified: false,
        rating: 4.6
      },
      category: "Photography",
      price: 1200,
      country: "Canada",
      date: "2024-01-28",
      image: "https://images.unsplash.com/photo-1500673922987-e212871fec22?w=400",
      views: 876,
      likes: 124,
      bookmarks: 45,
      license: "Non-exclusive",
      trending: false,
      featured: false,
      description: "Macro photography capturing intricate patterns found in nature, from leaves to water formations.",
      tags: ["Nature", "Macro", "Patterns"],
      aiScore: 75
    },
    {
      id: 4,
      title: "Novel: The Last Symphony",
      creator: {
        name: "Emma Rodriguez",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
        verified: true,
        rating: 4.8
      },
      category: "Literature",
      price: 15000,
      country: "Spain",
      date: "2024-03-05",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400",
      views: 543,
      likes: 78,
      bookmarks: 23,
      license: "Commercial",
      trending: false,
      featured: true,
      description: "A compelling story about a conductor's final performance, blending music and human emotion.",
      tags: ["Fiction", "Music", "Drama"],
      aiScore: 94
    },
    {
      id: 5,
      title: "UI Design System: ModernFlow",
      creator: {
        name: "David Kim",
        avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100",
        verified: true,
        rating: 4.9
      },
      category: "Design",
      price: 3500,
      country: "South Korea",
      date: "2024-02-20",
      image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=400",
      views: 1876,
      likes: 234,
      bookmarks: 112,
      license: "Commercial",
      trending: true,
      featured: false,
      description: "Complete UI design system with components, icons, and guidelines for modern applications.",
      tags: ["UI", "Design System", "Components"],
      aiScore: 89
    }
  ];

  const categories = ["all", "Art", "Music", "Literature", "Design", "Photography"];
  const countries = ["all", "USA", "UK", "Canada", "Spain", "South Korea", "France", "Germany", "Japan"];
  const sortOptions = [
    { value: "recent", label: "Most Recent" },
    { value: "popular", label: "Most Popular" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "trending", label: "Trending" },
    { value: "ai-score", label: "AI Score" }
  ];

  // Filter and sort logic
  const filteredIPs = mockIPs
    .filter(ip => {
      const matchesSearch = ip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           ip.creator.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           ip.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = selectedCategory === "all" || ip.category === selectedCategory;
      const matchesPrice = ip.price >= priceRange[0] && ip.price <= priceRange[1];
      const matchesCountry = selectedCountry === "all" || ip.country === selectedCountry;
      
      return matchesSearch && matchesCategory && matchesPrice && matchesCountry;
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

  const toggleLike = (id: number) => {
    setLikedItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const toggleBookmark = (id: number) => {
    setBookmarkedItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const trendingIPs = mockIPs.filter(ip => ip.trending).slice(0, 3);
  const featuredIPs = mockIPs.filter(ip => ip.featured).slice(0, 4);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">IP Browser & Discovery</h1>
          <p className="text-gray-600">Discover and explore intellectual property from creators worldwide</p>
        </div>

        {/* Enhanced Search Bar */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search IPs, creators, or tags..."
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
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Enhanced Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="h-5 w-5" />
                  Advanced Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Category Filter */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Category</label>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(category => (
                        <SelectItem key={category} value={category}>
                          {category === "all" ? "All Categories" : category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Country Filter */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Country</label>
                  <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent>
                      {countries.map(country => (
                        <SelectItem key={country} value={country}>
                          {country === "all" ? "All Countries" : country}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Price Range */}
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Price Range: ${priceRange[0]} - ${priceRange[1]}
                  </label>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={20000}
                    step={100}
                    className="mt-2"
                  />
                </div>

                {/* Quick Filters */}
                <div>
                  <label className="text-sm font-medium mb-3 block">Quick Filters</label>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start text-sm">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Trending Only
                    </Button>
                    <Button variant="outline" className="w-full justify-start text-sm">
                      <Award className="h-4 w-4 mr-2" />
                      Featured Only
                    </Button>
                    <Button variant="outline" className="w-full justify-start text-sm">
                      <Zap className="h-4 w-4 mr-2" />
                      High AI Score
                    </Button>
                  </div>
                </div>

                <Button 
                  className="w-full" 
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                    setSelectedCountry("all");
                    setPriceRange([0, 10000]);
                  }}
                >
                  Reset Filters
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="all" className="mb-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="all">All ({filteredIPs.length})</TabsTrigger>
                <TabsTrigger value="trending">Trending ({trendingIPs.length})</TabsTrigger>
                <TabsTrigger value="featured">Featured ({featuredIPs.length})</TabsTrigger>
                <TabsTrigger value="recent">Recent</TabsTrigger>
              </TabsList>

              {/* All IPs Tab */}
              <TabsContent value="all">
                {viewMode === "grid" ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredIPs.map((ip) => (
                      <Card key={ip.id} className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
                        <div className="relative">
                          <img 
                            src={ip.image} 
                            alt={ip.title}
                            className="w-full h-48 object-cover rounded-t-lg"
                          />
                          <div className="absolute top-2 right-2 flex gap-1">
                            <Button 
                              size="sm" 
                              variant={likedItems.includes(ip.id) ? "default" : "secondary"}
                              className={`h-8 w-8 p-0 ${likedItems.includes(ip.id) ? "bg-red-500 hover:bg-red-600" : ""}`}
                              onClick={(e) => {
                                e.preventDefault();
                                toggleLike(ip.id);
                              }}
                            >
                              <Heart className={`h-4 w-4 ${likedItems.includes(ip.id) ? "fill-white" : ""}`} />
                            </Button>
                            <Button 
                              size="sm" 
                              variant={bookmarkedItems.includes(ip.id) ? "default" : "secondary"}
                              className={`h-8 w-8 p-0 ${bookmarkedItems.includes(ip.id) ? "bg-purple-600 hover:bg-purple-700" : ""}`}
                              onClick={(e) => {
                                e.preventDefault();
                                toggleBookmark(ip.id);
                              }}
                            >
                              <Bookmark className={`h-4 w-4 ${bookmarkedItems.includes(ip.id) ? "fill-white" : ""}`} />
                            </Button>
                          </div>
                          <div className="absolute bottom-2 left-2 flex gap-1">
                            <Badge className={ip.license === "Exclusive" ? "bg-purple-600" : "bg-blue-600"}>
                              {ip.license}
                            </Badge>
                            {ip.trending && (
                              <Badge className="bg-orange-600">
                                <TrendingUp className="h-3 w-3 mr-1" />
                                Trending
                              </Badge>
                            )}
                            {ip.featured && (
                              <Badge className="bg-green-600">
                                <Award className="h-3 w-3 mr-1" />
                                Featured
                              </Badge>
                            )}
                          </div>
                          
                          {/* AI Score Badge */}
                          <div className="absolute top-2 left-2">
                            <Badge className="bg-gradient-to-r from-purple-500 to-blue-500">
                              <Zap className="h-3 w-3 mr-1" />
                              AI {ip.aiScore}
                            </Badge>
                          </div>
                        </div>
                        <CardContent className="p-4">
                          <Link to={`/ip/${ip.id}`}>
                            <h3 className="font-semibold text-lg mb-2 group-hover:text-purple-600 transition-colors line-clamp-1">
                              {ip.title}
                            </h3>
                          </Link>
                          <p className="text-gray-600 text-sm mb-3 line-clamp-2">{ip.description}</p>
                          
                          {/* Creator Info */}
                          <div className="flex items-center gap-2 mb-3">
                            <Avatar className="h-6 w-6">
                              <AvatarImage src={ip.creator.avatar} />
                              <AvatarFallback>{ip.creator.name[0]}</AvatarFallback>
                            </Avatar>
                            <span className="text-sm text-gray-600">{ip.creator.name}</span>
                            {ip.creator.verified && (
                              <Award className="h-3 w-3 text-blue-500" />
                            )}
                            <div className="flex items-center gap-1 ml-auto">
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <span className="text-xs">{ip.creator.rating}</span>
                            </div>
                          </div>

                          {/* Tags */}
                          <div className="flex flex-wrap gap-1 mb-3">
                            {ip.tags.slice(0, 2).map((tag, index) => (
                              <Badge key={index} variant="outline" className="text-xs">{tag}</Badge>
                            ))}
                            {ip.tags.length > 2 && (
                              <Badge variant="outline" className="text-xs">+{ip.tags.length - 2}</Badge>
                            )}
                          </div>

                          {/* Stats and Price */}
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                              <span className="flex items-center gap-1">
                                <Eye className="h-4 w-4" />
                                {ip.views}
                              </span>
                              <span className="flex items-center gap-1">
                                <Heart className="h-4 w-4" />
                                {ip.likes}
                              </span>
                            </div>
                            <Badge variant="outline">{ip.category}</Badge>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1">
                              <DollarSign className="h-4 w-4 text-green-600" />
                              <span className="font-semibold text-green-600">${ip.price.toLocaleString()}</span>
                            </div>
                            <div className="flex items-center gap-1 text-sm text-gray-500">
                              <MapPin className="h-3 w-3" />
                              {ip.country}
                            </div>
                          </div>

                          <Link to={`/ip/${ip.id}`}>
                            <Button className="w-full mt-3" variant="outline">
                              View Details
                            </Button>
                          </Link>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  // List View
                  <div className="space-y-4">
                    {filteredIPs.map((ip) => (
                      <Card key={ip.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex gap-6">
                            <div className="relative">
                              <img 
                                src={ip.image} 
                                alt={ip.title}
                                className="w-32 h-24 object-cover rounded-lg flex-shrink-0"
                              />
                              <Badge className="absolute -top-2 -right-2 bg-gradient-to-r from-purple-500 to-blue-500">
                                <Zap className="h-3 w-3 mr-1" />
                                {ip.aiScore}
                              </Badge>
                            </div>
                            <div className="flex-1">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-2">
                                    <Link to={`/ip/${ip.id}`}>
                                      <h3 className="font-semibold text-lg hover:text-purple-600 transition-colors">
                                        {ip.title}
                                      </h3>
                                    </Link>
                                    {ip.trending && (
                                      <Badge className="bg-orange-600">
                                        <TrendingUp className="h-3 w-3 mr-1" />
                                        Trending
                                      </Badge>
                                    )}
                                    {ip.featured && (
                                      <Badge className="bg-green-600">
                                        <Award className="h-3 w-3 mr-1" />
                                        Featured
                                      </Badge>
                                    )}
                                  </div>
                                  <p className="text-gray-600 text-sm mb-3">{ip.description}</p>
                                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-2">
                                    <div className="flex items-center gap-2">
                                      <Avatar className="h-5 w-5">
                                        <AvatarImage src={ip.creator.avatar} />
                                        <AvatarFallback>{ip.creator.name[0]}</AvatarFallback>
                                      </Avatar>
                                      <span>{ip.creator.name}</span>
                                      {ip.creator.verified && (
                                        <Award className="h-3 w-3 text-blue-500" />
                                      )}
                                    </div>
                                    <span className="flex items-center gap-1">
                                      <Calendar className="h-4 w-4" />
                                      {ip.date}
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <MapPin className="h-4 w-4" />
                                      {ip.country}
                                    </span>
                                  </div>
                                  <div className="flex flex-wrap gap-1">
                                    {ip.tags.map((tag, index) => (
                                      <Badge key={index} variant="outline" className="text-xs">{tag}</Badge>
                                    ))}
                                  </div>
                                </div>
                                <div className="text-right ml-4">
                                  <div className="flex items-center gap-1 mb-2">
                                    <DollarSign className="h-4 w-4 text-green-600" />
                                    <span className="font-semibold text-green-600">${ip.price.toLocaleString()}</span>
                                  </div>
                                  <div className="flex gap-2 mb-2">
                                    <Badge variant="outline">{ip.category}</Badge>
                                    <Badge className={ip.license === "Exclusive" ? "bg-purple-600" : "bg-blue-600"}>
                                      {ip.license}
                                    </Badge>
                                  </div>
                                  <div className="flex gap-1">
                                    <Button 
                                      size="sm" 
                                      variant={likedItems.includes(ip.id) ? "default" : "outline"}
                                      className={`h-8 w-8 p-0 ${likedItems.includes(ip.id) ? "bg-red-500 hover:bg-red-600" : ""}`}
                                      onClick={() => toggleLike(ip.id)}
                                    >
                                      <Heart className={`h-4 w-4 ${likedItems.includes(ip.id) ? "fill-white" : ""}`} />
                                    </Button>
                                    <Button 
                                      size="sm" 
                                      variant={bookmarkedItems.includes(ip.id) ? "default" : "outline"}
                                      className={`h-8 w-8 p-0 ${bookmarkedItems.includes(ip.id) ? "bg-purple-600 hover:bg-purple-700" : ""}`}
                                      onClick={() => toggleBookmark(ip.id)}
                                    >
                                      <Bookmark className={`h-4 w-4 ${bookmarkedItems.includes(ip.id) ? "fill-white" : ""}`} />
                                    </Button>
                                    <Link to={`/ip/${ip.id}`}>
                                      <Button size="sm" variant="outline">
                                        View
                                      </Button>
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>

              {/* Trending Tab */}
              <TabsContent value="trending">
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {trendingIPs.map((ip) => (
                    <Card key={ip.id} className="group hover:shadow-lg transition-shadow cursor-pointer border-orange-200">
                      <div className="relative">
                        <img 
                          src={ip.image} 
                          alt={ip.title}
                          className="w-full h-48 object-cover rounded-t-lg"
                        />
                        <Badge className="absolute top-2 left-2 bg-orange-600">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          Trending
                        </Badge>
                        <div className="absolute top-2 right-2 flex gap-1">
                          <Button 
                            size="sm" 
                            variant={likedItems.includes(ip.id) ? "default" : "secondary"}
                            className={`h-8 w-8 p-0 ${likedItems.includes(ip.id) ? "bg-red-500 hover:bg-red-600" : ""}`}
                            onClick={(e) => {
                              e.preventDefault();
                              toggleLike(ip.id);
                            }}
                          >
                            <Heart className={`h-4 w-4 ${likedItems.includes(ip.id) ? "fill-white" : ""}`} />
                          </Button>
                          <Button 
                            size="sm" 
                            variant={bookmarkedItems.includes(ip.id) ? "default" : "secondary"}
                            className={`h-8 w-8 p-0 ${bookmarkedItems.includes(ip.id) ? "bg-purple-600 hover:bg-purple-700" : ""}`}
                            onClick={(e) => {
                              e.preventDefault();
                              toggleBookmark(ip.id);
                            }}
                          >
                            <Bookmark className={`h-4 w-4 ${bookmarkedItems.includes(ip.id) ? "fill-white" : ""}`} />
                          </Button>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <Link to={`/ip/${ip.id}`}>
                          <h3 className="font-semibold text-lg mb-2 group-hover:text-purple-600 transition-colors">
                            {ip.title}
                          </h3>
                        </Link>
                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{ip.description}</p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-4 w-4 text-green-600" />
                            <span className="font-semibold text-green-600">${ip.price.toLocaleString()}</span>
                          </div>
                          <Badge variant="outline">{ip.category}</Badge>
                        </div>
                        
                        <Link to={`/ip/${ip.id}`}>
                          <Button className="w-full mt-3" variant="outline">
                            View Details
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Featured Tab */}
              <TabsContent value="featured">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {featuredIPs.map((ip) => (
                    <Card key={ip.id} className="group hover:shadow-lg transition-shadow cursor-pointer border-green-200">
                      <div className="md:flex">
                        <div className="md:w-1/2 relative">
                          <img 
                            src={ip.image} 
                            alt={ip.title}
                            className="w-full h-48 md:h-full object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none"
                          />
                          <Badge className="absolute top-2 left-2 bg-green-600">
                            <Award className="h-3 w-3 mr-1" />
                            Featured
                          </Badge>
                        </div>
                        <div className="md:w-1/2 p-4">
                          <Link to={`/ip/${ip.id}`}>
                            <h3 className="font-semibold text-lg mb-2 group-hover:text-purple-600 transition-colors">
                              {ip.title}
                            </h3>
                          </Link>
                          <p className="text-gray-600 text-sm mb-3">{ip.description}</p>
                          
                          <div className="flex items-center gap-2 mb-3">
                            <Avatar className="h-6 w-6">
                              <AvatarImage src={ip.creator.avatar} />
                              <AvatarFallback>{ip.creator.name[0]}</AvatarFallback>
                            </Avatar>
                            <span className="text-sm text-gray-600">{ip.creator.name}</span>
                            {ip.creator.verified && (
                              <Award className="h-3 w-3 text-blue-500" />
                            )}
                          </div>
                          
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-1">
                              <DollarSign className="h-4 w-4 text-green-600" />
                              <span className="font-semibold text-green-600">${ip.price.toLocaleString()}</span>
                            </div>
                            <Badge variant="outline">{ip.category}</Badge>
                          </div>
                          
                          <div className="flex gap-1 mb-3">
                            <Button 
                              size="sm" 
                              variant={likedItems.includes(ip.id) ? "default" : "outline"}
                              className={`h-8 w-8 p-0 ${likedItems.includes(ip.id) ? "bg-red-500 hover:bg-red-600" : ""}`}
                              onClick={() => toggleLike(ip.id)}
                            >
                              <Heart className={`h-4 w-4 ${likedItems.includes(ip.id) ? "fill-white" : ""}`} />
                            </Button>
                            <Button 
                              size="sm" 
                              variant={bookmarkedItems.includes(ip.id) ? "default" : "outline"}
                              className={`h-8 w-8 p-0 ${bookmarkedItems.includes(ip.id) ? "bg-purple-600 hover:bg-purple-700" : ""}`}
                              onClick={() => toggleBookmark(ip.id)}
                            >
                              <Bookmark className={`h-4 w-4 ${bookmarkedItems.includes(ip.id) ? "fill-white" : ""}`} />
                            </Button>
                            <Link to={`/ip/${ip.id}`} className="flex-1">
                              <Button size="sm" variant="outline" className="w-full">
                                View Details
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Recent Tab */}
              <TabsContent value="recent">
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredIPs.slice(0, 6).map((ip) => (
                    <Card key={ip.id} className="group hover:shadow-lg transition-shadow cursor-pointer">
                      <div className="relative">
                        <img 
                          src={ip.image} 
                          alt={ip.title}
                          className="w-full h-48 object-cover rounded-t-lg"
                        />
                        <div className="absolute top-2 right-2 flex gap-1">
                          <Button 
                            size="sm" 
                            variant={likedItems.includes(ip.id) ? "default" : "secondary"}
                            className={`h-8 w-8 p-0 ${likedItems.includes(ip.id) ? "bg-red-500 hover:bg-red-600" : ""}`}
                            onClick={(e) => {
                              e.preventDefault();
                              toggleLike(ip.id);
                            }}
                          >
                            <Heart className={`h-4 w-4 ${likedItems.includes(ip.id) ? "fill-white" : ""}`} />
                          </Button>
                          <Button 
                            size="sm" 
                            variant={bookmarkedItems.includes(ip.id) ? "default" : "secondary"}
                            className={`h-8 w-8 p-0 ${bookmarkedItems.includes(ip.id) ? "bg-purple-600 hover:bg-purple-700" : ""}`}
                            onClick={(e) => {
                              e.preventDefault();
                              toggleBookmark(ip.id);
                            }}
                          >
                            <Bookmark className={`h-4 w-4 ${bookmarkedItems.includes(ip.id) ? "fill-white" : ""}`} />
                          </Button>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <Link to={`/ip/${ip.id}`}>
                          <h3 className="font-semibold text-lg mb-2 group-hover:text-purple-600 transition-colors">
                            {ip.title}
                          </h3>
                        </Link>
                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{ip.description}</p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-4 w-4 text-green-600" />
                            <span className="font-semibold text-green-600">${ip.price.toLocaleString()}</span>
                          </div>
                          <span className="text-sm text-gray-500">{ip.date}</span>
                        </div>
                        
                        <Link to={`/ip/${ip.id}`}>
                          <Button className="w-full mt-3" variant="outline">
                            View Details
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  );
};

export default IPBrowser;
