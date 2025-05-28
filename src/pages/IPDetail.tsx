
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { 
  Heart, 
  Bookmark, 
  Share2, 
  Download, 
  MessageCircle, 
  Star, 
  User, 
  Calendar, 
  MapPin, 
  DollarSign, 
  Eye, 
  FileText,
  Shield,
  Zap,
  TrendingUp,
  Award,
  PlayCircle,
  Send
} from "lucide-react";

const IPDetail = () => {
  const { id } = useParams();
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [comment, setComment] = useState("");
  const [licenseType, setLicenseType] = useState("standard");

  // Mock detailed IP data
  const ipData = {
    id: 1,
    title: "Digital Art Collection: Urban Dreams",
    description: "A stunning collection of urban-inspired digital artwork featuring cityscapes and modern architecture. This comprehensive collection includes 25 high-resolution digital paintings that capture the essence of modern urban life, from bustling street scenes to serene rooftop views. Each piece is meticulously crafted with attention to lighting, composition, and emotional depth.",
    creator: {
      name: "Alex Chen",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
      bio: "Digital artist with 10+ years of experience in urban landscape art",
      followers: 12500,
      verified: true,
      rating: 4.9,
      totalSales: 156
    },
    category: "Art",
    price: 2500,
    country: "USA",
    date: "2024-01-15",
    images: [
      "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800",
      "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800",
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800",
      "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1f?w=800"
    ],
    views: 1234,
    likes: 89,
    bookmarks: 34,
    license: "Commercial",
    tags: ["Urban", "Digital Art", "Cityscape", "Modern", "Architecture"],
    aiInsights: {
      trendingScore: 85,
      viralPotential: "High",
      marketDemand: "Growing",
      competitiveAnalysis: "Above average in urban art category"
    },
    licensing: {
      standard: { price: 2500, description: "Standard commercial license" },
      extended: { price: 5000, description: "Extended commercial license with exclusivity" },
      exclusive: { price: 15000, description: "Exclusive worldwide rights" }
    },
    reviews: [
      {
        id: 1,
        user: "Sarah M.",
        rating: 5,
        comment: "Absolutely stunning artwork! Perfect for our marketing campaign.",
        date: "2024-03-10",
        verified: true
      },
      {
        id: 2,
        user: "Mike R.",
        rating: 4,
        comment: "Great quality and unique style. Highly recommended!",
        date: "2024-03-08",
        verified: true
      }
    ],
    relatedIPs: [
      {
        id: 2,
        title: "City Lights Collection",
        image: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=400",
        price: 1800,
        creator: "Emma Davis"
      },
      {
        id: 3,
        title: "Modern Architecture Series",
        image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400",
        price: 3200,
        creator: "John Wilson"
      }
    ]
  };

  const [currentImage, setCurrentImage] = useState(0);

  const handleLike = () => setIsLiked(!isLiked);
  const handleBookmark = () => setIsBookmarked(!isBookmarked);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm text-gray-600">
          <Link to="/" className="hover:text-purple-600">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/ip-browser" className="hover:text-purple-600">IP Browser</Link>
          <span className="mx-2">/</span>
          <span>{ipData.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <Card>
              <CardContent className="p-0">
                <div className="relative">
                  <img 
                    src={ipData.images[currentImage]} 
                    alt={ipData.title}
                    className="w-full h-96 object-cover rounded-t-lg"
                  />
                  <div className="absolute top-4 right-4 flex gap-2">
                    <Button 
                      size="sm" 
                      variant={isLiked ? "default" : "secondary"}
                      onClick={handleLike}
                      className={isLiked ? "bg-red-500 hover:bg-red-600" : ""}
                    >
                      <Heart className={`h-4 w-4 ${isLiked ? "fill-white" : ""}`} />
                    </Button>
                    <Button 
                      size="sm" 
                      variant={isBookmarked ? "default" : "secondary"}
                      onClick={handleBookmark}
                      className={isBookmarked ? "bg-purple-600 hover:bg-purple-700" : ""}
                    >
                      <Bookmark className={`h-4 w-4 ${isBookmarked ? "fill-white" : ""}`} />
                    </Button>
                    <Button size="sm" variant="secondary">
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <Badge className="absolute bottom-4 left-4 bg-black/70 text-white">
                    {currentImage + 1} / {ipData.images.length}
                  </Badge>
                </div>
                <div className="p-4 flex gap-2 overflow-x-auto">
                  {ipData.images.map((image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt={`Preview ${index + 1}`}
                      className={`w-20 h-20 object-cover rounded cursor-pointer border-2 ${
                        currentImage === index ? 'border-purple-600' : 'border-gray-200'
                      }`}
                      onClick={() => setCurrentImage(index)}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Details and Description */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl mb-2">{ipData.title}</CardTitle>
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                      <span className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        {ipData.views} views
                      </span>
                      <span className="flex items-center gap-1">
                        <Heart className="h-4 w-4" />
                        {ipData.likes} likes
                      </span>
                      <span className="flex items-center gap-1">
                        <Bookmark className="h-4 w-4" />
                        {ipData.bookmarks} bookmarks
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {ipData.date}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-600 mb-1">
                      ${ipData.price}
                    </div>
                    <Badge variant="outline">{ipData.license}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-6">{ipData.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {ipData.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary">{tag}</Badge>
                  ))}
                </div>

                {/* AI Insights */}
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-purple-800 mb-3 flex items-center gap-2">
                    <Zap className="h-5 w-5" />
                    AI Market Insights
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Trending Score</p>
                      <div className="flex items-center gap-2">
                        <Progress value={ipData.aiInsights.trendingScore} className="flex-1" />
                        <span className="font-semibold">{ipData.aiInsights.trendingScore}%</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-gray-600">Viral Potential</p>
                      <p className="font-semibold text-green-600">{ipData.aiInsights.viralPotential}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Market Demand</p>
                      <p className="font-semibold text-blue-600">{ipData.aiInsights.marketDemand}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Competition</p>
                      <p className="font-semibold text-orange-600">{ipData.aiInsights.competitiveAnalysis}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tabs for additional content */}
            <Tabs defaultValue="reviews" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
                <TabsTrigger value="licensing">Licensing</TabsTrigger>
                <TabsTrigger value="technical">Technical</TabsTrigger>
                <TabsTrigger value="related">Related</TabsTrigger>
              </TabsList>

              <TabsContent value="reviews" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Customer Reviews</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {ipData.reviews.map((review) => (
                      <div key={review.id} className="border-b pb-4 last:border-b-0">
                        <div className="flex items-start gap-3">
                          <Avatar>
                            <AvatarFallback>{review.user[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium">{review.user}</span>
                              {review.verified && (
                                <Badge variant="outline" className="text-xs">Verified</Badge>
                              )}
                              <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                  <Star 
                                    key={i} 
                                    className={`h-4 w-4 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                                  />
                                ))}
                              </div>
                            </div>
                            <p className="text-gray-700 text-sm mb-1">{review.comment}</p>
                            <p className="text-xs text-gray-500">{review.date}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {/* Add review form */}
                    <div className="pt-4">
                      <h4 className="font-medium mb-3">Leave a Review</h4>
                      <div className="space-y-3">
                        <div className="flex gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="h-5 w-5 cursor-pointer text-gray-300 hover:text-yellow-400" />
                          ))}
                        </div>
                        <Textarea placeholder="Share your experience..." value={comment} onChange={(e) => setComment(e.target.value)} />
                        <Button>Submit Review</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="licensing" className="space-y-4">
                <div className="grid gap-4">
                  {Object.entries(ipData.licensing).map(([type, info]) => (
                    <Card key={type} className={`cursor-pointer border-2 ${licenseType === type ? 'border-purple-600' : 'border-gray-200'}`}>
                      <CardContent className="p-4" onClick={() => setLicenseType(type)}>
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-semibold capitalize">{type} License</h4>
                            <p className="text-gray-600 text-sm">{info.description}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-xl font-bold text-green-600">${info.price}</div>
                            <Button size="sm" variant={licenseType === type ? "default" : "outline"}>
                              Select
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="technical" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Technical Specifications</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="font-medium">File Format</p>
                        <p className="text-gray-600">High-res JPEG, PNG, PSD</p>
                      </div>
                      <div>
                        <p className="font-medium">Resolution</p>
                        <p className="text-gray-600">4K (3840 × 2160)</p>
                      </div>
                      <div>
                        <p className="font-medium">File Size</p>
                        <p className="text-gray-600">15-25 MB per image</p>
                      </div>
                      <div>
                        <p className="font-medium">Color Profile</p>
                        <p className="text-gray-600">sRGB, Adobe RGB</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="related" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {ipData.relatedIPs.map((relatedIP) => (
                    <Card key={relatedIP.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                      <CardContent className="p-4">
                        <img 
                          src={relatedIP.image} 
                          alt={relatedIP.title}
                          className="w-full h-32 object-cover rounded mb-3"
                        />
                        <h4 className="font-medium mb-1">{relatedIP.title}</h4>
                        <p className="text-sm text-gray-600 mb-2">by {relatedIP.creator}</p>
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-green-600">${relatedIP.price}</span>
                          <Button size="sm" variant="outline">View</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Creator Profile */}
            <Card>
              <CardHeader>
                <CardTitle>Creator Profile</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3 mb-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={ipData.creator.avatar} />
                    <AvatarFallback>{ipData.creator.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold">{ipData.creator.name}</h4>
                      {ipData.creator.verified && (
                        <Award className="h-4 w-4 text-blue-500" />
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{ipData.creator.rating}</span>
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-600 text-sm mb-4">{ipData.creator.bio}</p>
                
                <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                  <div>
                    <p className="font-medium">{ipData.creator.followers.toLocaleString()}</p>
                    <p className="text-gray-600">Followers</p>
                  </div>
                  <div>
                    <p className="font-medium">{ipData.creator.totalSales}</p>
                    <p className="text-gray-600">Sales</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Button className="w-full">Follow Creator</Button>
                  <Button variant="outline" className="w-full">View Portfolio</Button>
                </div>
              </CardContent>
            </Card>

            {/* Purchase Options */}
            <Card>
              <CardHeader>
                <CardTitle>Purchase Options</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-purple-800 mb-2">Selected License</h4>
                  <p className="text-sm text-purple-700 mb-3">
                    {ipData.licensing[licenseType as keyof typeof ipData.licensing].description}
                  </p>
                  <div className="text-2xl font-bold text-purple-800">
                    ${ipData.licensing[licenseType as keyof typeof ipData.licensing].price}
                  </div>
                </div>
                
                <Button className="w-full bg-purple-600 hover:bg-purple-700">
                  <DollarSign className="h-4 w-4 mr-2" />
                  Purchase License
                </Button>
                
                <Button variant="outline" className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Preview Download
                </Button>
                
                <Button variant="outline" className="w-full">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Contact Creator
                </Button>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Category</span>
                    <Badge variant="outline">{ipData.category}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Location</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {ipData.country}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Listed</span>
                    <span>{ipData.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Usage Rights</span>
                    <span>{ipData.license}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default IPDetail;
