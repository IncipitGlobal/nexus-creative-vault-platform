
import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Search, Filter, Heart, BookmarkPlus, Star, MapPin, Calendar, DollarSign, User, Eye } from "lucide-react";

const IPBrowser = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [selectedCountry, setSelectedCountry] = useState("all");

  // Mock data for IP listings
  const mockIPs = [
    {
      id: 1,
      title: "Digital Art Collection: Urban Dreams",
      creator: "Alex Chen",
      category: "Art",
      price: 2500,
      country: "USA",
      date: "2024-01-15",
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400",
      views: 1234,
      likes: 89,
      license: "Commercial",
      description: "A stunning collection of urban-inspired digital artwork featuring cityscapes and modern architecture."
    },
    {
      id: 2,
      title: "Indie Music Album: Midnight Echoes",
      creator: "Sarah Johnson",
      category: "Music",
      price: 5000,
      country: "UK",
      date: "2024-02-10",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400",
      views: 2156,
      likes: 167,
      license: "Exclusive",
      description: "A haunting collection of indie tracks perfect for film soundtracks and atmospheric content."
    },
    {
      id: 3,
      title: "Photography Series: Nature's Patterns",
      creator: "Michael Torres",
      category: "Photography",
      price: 1200,
      country: "Canada",
      date: "2024-01-28",
      image: "https://images.unsplash.com/photo-1500673922987-e212871fec22?w=400",
      views: 876,
      likes: 124,
      license: "Non-exclusive",
      description: "Macro photography capturing intricate patterns found in nature, from leaves to water formations."
    },
    {
      id: 4,
      title: "Novel: The Last Symphony",
      creator: "Emma Rodriguez",
      category: "Literature",
      price: 15000,
      country: "Spain",
      date: "2024-03-05",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400",
      views: 543,
      likes: 78,
      license: "Commercial",
      description: "A compelling story about a conductor's final performance, blending music and human emotion."
    }
  ];

  const categories = ["all", "Art", "Music", "Literature", "Design", "Photography"];
  const countries = ["all", "USA", "UK", "Canada", "Spain", "France", "Germany", "Japan"];

  const filteredIPs = mockIPs.filter(ip => {
    const matchesSearch = ip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         ip.creator.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || ip.category === selectedCategory;
    const matchesPrice = ip.price >= priceRange[0] && ip.price <= priceRange[1];
    const matchesCountry = selectedCountry === "all" || ip.country === selectedCountry;
    
    return matchesSearch && matchesCategory && matchesPrice && matchesCountry;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">IP Browser & Discovery</h1>
          <p className="text-gray-600">Discover and explore intellectual property from creators worldwide</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="h-5 w-5" />
                  Advanced Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Search */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Search</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search IPs or creators..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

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

                <Button className="w-full" variant="outline">
                  Reset Filters
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="grid" className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <TabsList>
                  <TabsTrigger value="grid">Grid View</TabsTrigger>
                  <TabsTrigger value="list">List View</TabsTrigger>
                </TabsList>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  Showing {filteredIPs.length} results
                </div>
              </div>

              <TabsContent value="grid">
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredIPs.map((ip) => (
                    <Card key={ip.id} className="group hover:shadow-lg transition-shadow cursor-pointer">
                      <div className="relative">
                        <img 
                          src={ip.image} 
                          alt={ip.title}
                          className="w-full h-48 object-cover rounded-t-lg"
                        />
                        <div className="absolute top-2 right-2 flex gap-1">
                          <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                            <Heart className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                            <BookmarkPlus className="h-4 w-4" />
                          </Button>
                        </div>
                        <Badge className="absolute bottom-2 left-2">{ip.license}</Badge>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-lg mb-2 group-hover:text-purple-600 transition-colors">
                          {ip.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{ip.description}</p>
                        
                        <div className="flex items-center gap-2 mb-3">
                          <User className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{ip.creator}</span>
                        </div>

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
                            <span className="font-semibold text-green-600">${ip.price}</span>
                          </div>
                          <div className="flex items-center gap-1 text-sm text-gray-500">
                            <MapPin className="h-3 w-3" />
                            {ip.country}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="list">
                <div className="space-y-4">
                  {filteredIPs.map((ip) => (
                    <Card key={ip.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex gap-4">
                          <img 
                            src={ip.image} 
                            alt={ip.title}
                            className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
                          />
                          <div className="flex-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <h3 className="font-semibold text-lg mb-1">{ip.title}</h3>
                                <p className="text-gray-600 text-sm mb-2">{ip.description}</p>
                                <div className="flex items-center gap-4 text-sm text-gray-500">
                                  <span className="flex items-center gap-1">
                                    <User className="h-4 w-4" />
                                    {ip.creator}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Calendar className="h-4 w-4" />
                                    {ip.date}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <MapPin className="h-4 w-4" />
                                    {ip.country}
                                  </span>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="flex items-center gap-1 mb-2">
                                  <DollarSign className="h-4 w-4 text-green-600" />
                                  <span className="font-semibold text-green-600">${ip.price}</span>
                                </div>
                                <div className="flex gap-2">
                                  <Badge variant="outline">{ip.category}</Badge>
                                  <Badge>{ip.license}</Badge>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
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
