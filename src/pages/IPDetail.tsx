import React, { useState } from 'react';
import { Navigation } from "@/components/Navigation";
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CreatorInteractionPanel from '@/components/ip-detail/CreatorInteractionPanel';
import PurchaseLicensePanel from '@/components/ip-detail/PurchaseLicensePanel';
import AnalyticsDashboard from '@/components/ip-detail/AnalyticsDashboard';
import ReviewsSystem from '@/components/ip-detail/ReviewsSystem';
import PricingDashboard from '@/components/ip-detail/PricingDashboard';
import NegotiationPanel from '@/components/ip-detail/NegotiationPanel';
import AIAdvisorPanel from '@/components/ip-detail/AIAdvisorPanel';
import RelatedIPAssets from '@/components/ip-detail/RelatedIPAssets';
import MessagingSystem from '@/components/ip-detail/MessagingSystem';
import AuthModal from '@/components/modals/AuthModal';
import { 
  Heart, 
  Share2, 
  Download, 
  Eye, 
  CheckCircle,
  ArrowLeft
} from 'lucide-react';
import { Link } from 'react-router-dom';
import FollowCreatorModal from '@/components/ip-detail/FollowCreatorModal';
import CreatorPortfolioModal from '@/components/ip-detail/CreatorPortfolioModal';
import ContactCreatorModal from '@/components/ip-detail/ContactCreatorModal';
import PreviewDownloadModal from '@/components/ip-detail/PreviewDownloadModal';

const IPDetail = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authAction, setAuthAction] = useState('');
  const [liked, setLiked] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(true); // Set to true to remove paywall
  const [showFollowModal, setShowFollowModal] = useState(false);
  const [showPortfolioModal, setShowPortfolioModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);

  // Mock data - will be replaced with Supabase data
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
    aiValuation: {
      current: 3200,
      trend: "+15%",
      confidence: 92
    },
    basePrice: 299
  };

  const licenseOptions = [
    {
      id: 'standard',
      name: 'Standard',
      price: 299,
      description: 'Standard commercial license for single project use',
      features: ['Commercial use', 'Single project', 'Digital media only', '12 months support'],
      popular: false
    },
    {
      id: 'extended',
      name: 'Extended',
      price: 799,
      description: 'Extended commercial license with resale rights',
      features: ['Commercial use', 'Multiple projects', 'Print & digital media', 'Resale rights', '24 months support'],
      popular: true,
      discount: 15
    },
    {
      id: 'exclusive',
      name: 'Exclusive',
      price: 2499,
      description: 'Exclusive ownership transfer with full rights',
      features: ['Exclusive ownership', 'Unlimited projects', 'All media types', 'Full resale rights', 'Lifetime support'],
      popular: false
    }
  ];

  const analyticsData = {
    performance: {
      views: { current: 25600, trend: 15.2 },
      downloads: { current: 450, trend: 8.7 },
      revenue: { current: 12800, trend: 22.1 },
      engagement: { current: 7.4, trend: 5.3 }
    },
    demographics: {
      topCountries: [
        { country: 'United States', percentage: 35 },
        { country: 'Canada', percentage: 18 },
        { country: 'United Kingdom', percentage: 12 },
        { country: 'Germany', percentage: 10 },
        { country: 'Australia', percentage: 8 }
      ],
      ageGroups: [
        { group: '25-34', percentage: 42 },
        { group: '35-44', percentage: 28 },
        { group: '18-24', percentage: 18 },
        { group: '45-54', percentage: 12 }
      ],
      industries: [
        { industry: 'Gaming', percentage: 35 },
        { industry: 'Entertainment', percentage: 25 },
        { industry: 'Marketing', percentage: 20 },
        { industry: 'Tech', percentage: 15 },
        { industry: 'Other', percentage: 5 }
      ]
    },
    licensing: {
      standardLicense: 45,
      extendedLicense: 40,
      exclusiveLicense: 15
    },
    marketInsights: {
      marketPosition: 3,
      competitorAnalysis: "Your IP ranks in the top 5% of digital art assets. Strong demand in gaming and entertainment sectors with growing interest from tech companies.",
      growthPotential: 78,
      seasonalTrends: []
    }
  };

  const reviewsData = {
    reviews: [
      {
        id: '1',
        user: {
          name: 'Sarah Johnson',
          avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1b?w=100',
          verified: true,
          purchaseDate: '2024-01-10'
        },
        rating: 5,
        title: 'Exceptional Quality and Perfect for Our Game',
        content: 'This cyberpunk art collection exceeded our expectations. The neon aesthetics perfectly matched our game\'s theme, and the quality is outstanding. Highly recommended for any futuristic project.',
        date: '2024-01-15',
        helpful: 24,
        notHelpful: 2,
        licenseType: 'Extended',
        creatorResponse: {
          content: 'Thank you so much for the wonderful review! I\'m thrilled that the collection worked perfectly for your game. Looking forward to seeing the final result!',
          date: '2024-01-16'
        }
      }
    ],
    averageRating: 4.8,
    totalReviews: 127,
    ratingDistribution: { 5: 89, 4: 28, 3: 7, 2: 2, 1: 1 }
  };

  const handleAuthRequired = (action: string) => {
    console.log(`Action attempted: ${action}`);
    // Remove auth requirement - now all actions work directly
  };

  const handleFollowCreator = () => {
    setIsFollowing(!isFollowing);
    console.log('Follow status changed:', !isFollowing);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-2 text-sm">
            <Link to="/ip-browser" className="text-blue-600 hover:text-blue-800 transition-colors">
              <ArrowLeft className="h-4 w-4 mr-1 inline" />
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
            <Card className="overflow-hidden animate-fade-in hover:shadow-xl transition-all duration-300">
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
                    className={`transition-all duration-300 transform hover:scale-110 ${
                      liked ? "bg-red-500 hover:bg-red-600" : ""
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${liked ? "fill-white" : ""}`} />
                  </Button>
                  <Button size="sm" variant="secondary" className="transition-all duration-300 transform hover:scale-110">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="absolute bottom-4 left-4">
                  <Badge className="bg-black/70 text-white backdrop-blur-sm">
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
                      className="w-20 h-20 object-cover rounded-lg cursor-pointer opacity-70 hover:opacity-100 transition-all duration-300 transform hover:scale-110"
                    />
                  ))}
                </div>
              </div>
            </Card>

            {/* IP Details */}
            <Card className="animate-fade-in">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">{ipData.title}</h1>
                    <p className="text-gray-600 text-lg mb-4">{ipData.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {ipData.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="hover:bg-blue-100 transition-colors">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="text-right ml-6">
                    <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-4 py-2 rounded-lg animate-pulse">
                      <div className="text-sm">AI Valuation</div>
                      <div className="text-2xl font-bold">${ipData.aiValuation.current.toLocaleString()}</div>
                      <div className="text-sm opacity-90">{ipData.aiValuation.trend} this month</div>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-4 gap-4 p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg">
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
            <Tabs defaultValue="pricing" className="space-y-6 animate-fade-in">
              <TabsList className="grid w-full grid-cols-6">
                <TabsTrigger value="pricing">Pricing</TabsTrigger>
                <TabsTrigger value="negotiate">Negotiate</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="related">Similar</TabsTrigger>
              </TabsList>

              <TabsContent value="pricing">
                <PricingDashboard ipData={ipData} />
              </TabsContent>

              <TabsContent value="negotiate">
                <NegotiationPanel 
                  ipTitle={ipData.title}
                  basePrice={ipData.basePrice}
                  currentOffers={[]}
                  onSubmitOffer={(amount, message, terms) => console.log('Submit offer:', { amount, message, terms })}
                  onAcceptOffer={(offerId) => console.log('Accept offer:', offerId)}
                  onRejectOffer={(offerId) => console.log('Reject offer:', offerId)}
                />
              </TabsContent>

              <TabsContent value="analytics">
                <AnalyticsDashboard 
                  data={analyticsData} 
                  isVisible={true}
                />
              </TabsContent>

              <TabsContent value="reviews">
                <ReviewsSystem 
                  reviews={reviewsData.reviews}
                  averageRating={reviewsData.averageRating}
                  totalReviews={reviewsData.totalReviews}
                  ratingDistribution={reviewsData.ratingDistribution}
                  onSubmitReview={(review) => console.log('Submit review:', review)}
                  isVisible={true}
                />
              </TabsContent>

              <TabsContent value="details">
                <Card>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="font-semibold mb-4">Registration Details</h3>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Registration Date:</span>
                            <span>2024-01-15</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Blockchain:</span>
                            <span>Ethereum</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Certificate:</span>
                            <Badge className="bg-green-100 text-green-800">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Verified
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-4">Usage Rights</h3>
                        <div className="space-y-2">
                          <div className="flex items-center">
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-gray-700">Commercial & Personal Use</span>
                          </div>
                          <div className="flex items-center">
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-gray-700">Worldwide licensing</span>
                          </div>
                          <div className="flex items-center">
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                            <span className="text-gray-700">Resale rights available</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="related">
                <RelatedIPAssets 
                  currentIPId={ipData.id.toString()}
                  currentCategory={ipData.category}
                  currentTags={ipData.tags}
                />
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Creator Profile */}
            <CreatorInteractionPanel
              creator={ipData.creator}
              onFollowClick={() => setShowFollowModal(true)}
              onViewPortfolio={() => setShowPortfolioModal(true)}
              onContactCreator={() => setShowContactModal(true)}
            />

            {/* AI Advisor */}
            <AIAdvisorPanel 
              ipData={ipData}
              marketData={{
                currentTrend: "Growing ↗",
                demandLevel: 45,
                priceVolatility: 8,
                competitorAnalysis: "Moderate competition",
                seasonalFactors: ["Q1 gaming surge", "Holiday content demand"]
              }}
            />

            {/* Purchase/Licensing */}
            <PurchaseLicensePanel
              licenseOptions={licenseOptions}
              onPurchase={(licenseId, quantity) => console.log('Purchase:', licenseId, quantity)}
              onPreviewDownload={() => setShowPreviewModal(true)}
              aiValuation={ipData.aiValuation}
            />

            {/* Messaging System */}
            <MessagingSystem
              creatorId={ipData.creator.name}
              creatorName={ipData.creator.name}
              creatorAvatar={ipData.creator.avatar}
              currentUserId="current-user"
              ipTitle={ipData.title}
            />
          </div>
        </div>
      </div>

      {/* Modals */}
      <FollowCreatorModal
        isOpen={showFollowModal}
        onClose={() => setShowFollowModal(false)}
        creator={ipData.creator}
        isFollowing={isFollowing}
        onFollow={handleFollowCreator}
      />

      <CreatorPortfolioModal
        isOpen={showPortfolioModal}
        onClose={() => setShowPortfolioModal(false)}
        creator={ipData.creator}
      />

      <ContactCreatorModal
        isOpen={showContactModal}
        onClose={() => setShowContactModal(false)}
        creator={ipData.creator}
      />

      <PreviewDownloadModal
        isOpen={showPreviewModal}
        onClose={() => setShowPreviewModal(false)}
        ipTitle={ipData.title}
      />

      <AuthModal 
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        redirectAction={authAction}
      />
    </div>
  );
};

export default IPDetail;
