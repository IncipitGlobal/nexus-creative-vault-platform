
import React, { useState } from 'react';
import { Navigation } from "@/components/Navigation";
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AuthModal from '@/components/modals/AuthModal';
import { 
  Heart, 
  Share2, 
  Download, 
  Eye, 
  User, 
  Calendar, 
  Globe, 
  DollarSign,
  Shield,
  Award,
  Star,
  MessageCircle,
  ArrowLeft,
  Play,
  Zap,
  FileText,
  Clock,
  Users,
  TrendingUp,
  CheckCircle,
  ShoppingCart,
  Calculator
} from 'lucide-react';
import { Link } from 'react-router-dom';

const IPDetail = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authAction, setAuthAction] = useState('');
  const [selectedLicense, setSelectedLicense] = useState('standard');
  const [quantity, setQuantity] = useState(1);
  const [liked, setLiked] = useState(false);

  const ipData = {
    id: 5,
    title: "Neon Dreams: Futuristic Art Collection",
    description: "A stunning collection of futuristic digital artworks featuring neon aesthetics and cyberpunk themes. Perfect for gaming, entertainment, and tech brand applications.",
    creator: {
      name: "Alex Chen",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
      bio: "Digital artist specializing in cyberpunk and futuristic aesthetics",
      verified: true,
      rating: 4.9,
      followers: 15400,
      totalWorks: 156,
      joinDate: "2019",
      location: "San Francisco, CA"
    },
    images: [
      "https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=800",
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800"
    ],
    category: "Digital Art",
    tags: ["Digital Art", "Cyberpunk", "Neon", "Gaming", "Future"],
    stats: {
      views: 25600,
      likes: 1890,
      downloads: 450,
      shares: 280
    },
    registration: {
      date: "2024-01-15",
      blockchain: "Ethereum",
      certificate: "Verified",
      rights: "Commercial & Personal Use"
    },
    pricing: {
      standard: { price: 299, description: "Standard commercial license" },
      extended: { price: 799, description: "Extended commercial + resale rights" },
      exclusive: { price: 2499, description: "Exclusive ownership transfer" }
    },
    aiValuation: {
      current: 3200,
      trend: "+15%",
      confidence: 92,
      factors: ["Market demand", "Creator reputation", "Uniqueness", "Commercial potential"]
    }
  };

  const handleAuthRequired = (action: string) => {
    setAuthAction(action);
    setShowAuthModal(true);
  };

  const calculateTotal = () => {
    const basePrice = ipData.pricing[selectedLicense as keyof typeof ipData.pricing].price;
    return basePrice * quantity;
  };

  const relatedIPs = [
    {
      id: 6,
      title: "Cyberpunk City Landscapes",
      creator: "Maya Rodriguez",
      price: "$199",
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300",
      rating: 4.7
    },
    {
      id: 7,
      title: "Neon Typography Collection",
      creator: "David Kim",
      price: "$149",
      thumbnail: "https://images.unsplash.com/photo-1541644973432-da2ab7209ba3?w=300",
      rating: 4.8
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-2 text-sm">
            <Link to="/ip-browser" className="text-blue-600 hover:text-blue-800">
              IP Browser
            </Link>
            <span className="text-gray-500">/</span>
            <span className="text-gray-700">{ipData.category}</span>
            <span className="text-gray-500">/</span>
            <span className="font-medium">{ipData.title}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <Card className="overflow-hidden">
              <div className="relative">
                <img 
                  src={ipData.images[0]} 
                  alt={ipData.title}
                  className="w-full h-96 object-cover"
                />
                <div className="absolute top-4 right-4 flex gap-2">
                  <Button
                    size="sm"
                    variant={liked ? "default" : "secondary"}
                    onClick={() => setLiked(!liked)}
                    className={liked ? "bg-red-500 hover:bg-red-600" : ""}
                  >
                    <Heart className={`h-4 w-4 ${liked ? "fill-white" : ""}`} />
                  </Button>
                  <Button size="sm" variant="secondary">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="absolute bottom-4 left-4">
                  <Badge className="bg-black/70 text-white">
                    <Eye className="h-3 w-3 mr-1" />
                    {ipData.stats.views.toLocaleString()} views
                  </Badge>
                </div>
              </div>
              <div className="p-4">
                <div className="flex gap-2 overflow-x-auto">
                  {ipData.images.map((image, index) => (
                    <img 
                      key={index}
                      src={image} 
                      alt={`${ipData.title} ${index + 1}`}
                      className="w-20 h-20 object-cover rounded-lg cursor-pointer opacity-70 hover:opacity-100 transition-opacity"
                    />
                  ))}
                </div>
              </div>
            </Card>

            {/* IP Details */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">{ipData.title}</h1>
                    <p className="text-gray-600 text-lg mb-4">{ipData.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {ipData.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                      ))}
                    </div>
                  </div>
                  <div className="text-right ml-6">
                    <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-4 py-2 rounded-lg">
                      <div className="text-sm">AI Valuation</div>
                      <div className="text-2xl font-bold">${ipData.aiValuation.current.toLocaleString()}</div>
                      <div className="text-sm opacity-90">{ipData.aiValuation.trend} this month</div>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{ipData.stats.likes.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Likes</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{ipData.stats.downloads}</div>
                    <div className="text-sm text-gray-600">Downloads</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">{ipData.stats.shares}</div>
                    <div className="text-sm text-gray-600">Shares</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">{ipData.aiValuation.confidence}%</div>
                    <div className="text-sm text-gray-600">AI Confidence</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Detailed Information Tabs */}
            <Tabs defaultValue="details" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="licensing">Licensing</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>

              <TabsContent value="details">
                <Card>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="font-semibold mb-4">Registration Details</h3>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Registration Date:</span>
                            <span>{ipData.registration.date}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Blockchain:</span>
                            <span>{ipData.registration.blockchain}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Certificate:</span>
                            <Badge className="bg-green-100 text-green-800">
                              <Shield className="h-3 w-3 mr-1" />
                              {ipData.registration.certificate}
                            </Badge>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Usage Rights:</span>
                            <span>{ipData.registration.rights}</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-4">AI Valuation Factors</h3>
                        <div className="space-y-2">
                          {ipData.aiValuation.factors.map((factor, index) => (
                            <div key={index} className="flex items-center">
                              <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                              <span className="text-gray-700">{factor}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="licensing">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-4">Available License Types</h3>
                    <div className="space-y-4">
                      {Object.entries(ipData.pricing).map(([key, license]) => (
                        <div key={key} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-medium capitalize">{key} License</h4>
                              <p className="text-gray-600 text-sm">{license.description}</p>
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-green-600">${license.price}</div>
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="mt-2"
                                onClick={() => handleAuthRequired('purchase license')}
                              >
                                Select
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="analytics">
                <Card>
                  <CardContent className="p-6">
                    <div className="text-center py-8">
                      <TrendingUp className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Performance Analytics</h3>
                      <p className="text-gray-600 mb-4">View detailed performance metrics and market trends</p>
                      <Button 
                        className="bg-gradient-to-r from-blue-600 to-purple-600"
                        onClick={() => handleAuthRequired('view analytics')}
                      >
                        View Analytics
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reviews">
                <Card>
                  <CardContent className="p-6">
                    <div className="text-center py-8">
                      <Star className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">User Reviews</h3>
                      <p className="text-gray-600 mb-4">See what other users are saying about this IP</p>
                      <Button 
                        variant="outline"
                        onClick={() => handleAuthRequired('view reviews')}
                      >
                        View Reviews
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Creator Profile */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-4 mb-6">
                  <Avatar className="h-16 w-16 ring-2 ring-blue-200">
                    <AvatarImage src={ipData.creator.avatar} />
                    <AvatarFallback>{ipData.creator.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-bold text-lg">{ipData.creator.name}</h3>
                      {ipData.creator.verified && (
                        <Award className="h-5 w-5 text-blue-500" />
                      )}
                    </div>
                    <p className="text-gray-600 text-sm">{ipData.creator.bio}</p>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                      <span className="flex items-center">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                        {ipData.creator.rating}
                      </span>
                      <span>{ipData.creator.followers.toLocaleString()} followers</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="font-bold text-lg">{ipData.creator.totalWorks}</div>
                    <div className="text-sm text-gray-600">Total Works</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="font-bold text-lg">{ipData.creator.joinDate}</div>
                    <div className="text-sm text-gray-600">Member Since</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button 
                    className="w-full" 
                    variant="outline"
                    onClick={() => handleAuthRequired('follow creator')}
                  >
                    <User className="h-4 w-4 mr-2" />
                    Follow Creator
                  </Button>
                  <Button 
                    className="w-full" 
                    variant="outline"
                    onClick={() => handleAuthRequired('view portfolio')}
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    View Portfolio
                  </Button>
                  <Button 
                    className="w-full" 
                    variant="outline"
                    onClick={() => handleAuthRequired('contact creator')}
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Contact Creator
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Purchase/Licensing */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Purchase License
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium">License Type</label>
                  <Select value={selectedLicense} onValueChange={setSelectedLicense}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(ipData.pricing).map(([key, license]) => (
                        <SelectItem key={key} value={key}>
                          {key.charAt(0).toUpperCase() + key.slice(1)} - ${license.price}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium">Quantity</label>
                  <Input 
                    type="number" 
                    value={quantity} 
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    min="1"
                  />
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between items-center mb-2">
                    <span>Subtotal:</span>
                    <span className="font-semibold">${calculateTotal().toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span>Total:</span>
                    <span className="text-green-600">${calculateTotal().toLocaleString()}</span>
                  </div>
                </div>

                <Button 
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  onClick={() => handleAuthRequired('purchase license')}
                >
                  <Calculator className="h-4 w-4 mr-2" />
                  Calculate & Purchase
                </Button>

                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => handleAuthRequired('preview download')}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Preview Download
                </Button>
              </CardContent>
            </Card>

            {/* Related IPs */}
            <Card>
              <CardHeader>
                <CardTitle>Related IP Assets</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {relatedIPs.map((ip) => (
                  <div key={ip.id} className="flex space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                    <img 
                      src={ip.thumbnail} 
                      alt={ip.title}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{ip.title}</h4>
                      <p className="text-xs text-gray-600">{ip.creator}</p>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-sm font-semibold text-green-600">{ip.price}</span>
                        <div className="flex items-center">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
                          <span className="text-xs">{ip.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <AuthModal 
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        redirectAction={authAction}
      />
    </div>
  );
};

export default IPDetail;
