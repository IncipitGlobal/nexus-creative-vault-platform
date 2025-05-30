import React, { useState, useEffect } from 'react';
import { Navigation } from "@/components/Navigation";
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import ScratchOffReveal from '@/components/ip-universe/ScratchOffReveal';
import CountdownTimer from '@/components/ip-universe/CountdownTimer';
import DesignContest from '@/components/ip-universe/DesignContest';
import PortfolioTracker from '@/components/ip-universe/PortfolioTracker';
import { 
  Heart, 
  Share2, 
  Vote, 
  Clock, 
  TrendingUp, 
  Star,
  Users,
  Zap,
  Trophy,
  Target,
  Crown,
  Music,
  Gamepad2,
  Palette,
  ShoppingBag,
  Briefcase,
  Camera,
  Gift,
  MessageCircle
} from 'lucide-react';

const IPUniverseHub = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [userPoints, setUserPoints] = useState(1250);
  const [userLevel, setUserLevel] = useState(5);
  const [dailyStreak, setDailyStreak] = useState(7);

  // Mock data for trending launches
  const trendingLaunches = [
    {
      id: 1,
      title: "Dua Lipa x Nike Limited Edition Sneakers",
      artist: "Dua Lipa",
      brand: "Nike",
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800",
      category: "Fashion",
      timeLeft: "2d 14h 32m",
      votes: 15847,
      totalVotes: 25000,
      engagement: 89,
      price: "$180",
      limited: "Only 500 pairs",
      type: "celebrity"
    },
    {
      id: 2,
      title: "The Rock's Mana Tequila Brand",
      artist: "Dwayne Johnson",
      image: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=800",
      category: "Investment",
      timeLeft: "5d 8h 15m",
      votes: 23891,
      totalVotes: 30000,
      engagement: 95,
      raised: "$2.5M",
      target: "$5M",
      minInvestment: "$500",
      type: "investment"
    },
    {
      id: 3,
      title: "Taylor Swift Signed Guitar Collection",
      artist: "Taylor Swift",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800",
      category: "Collectibles",
      timeLeft: "1d 6h 44m",
      votes: 31245,
      totalVotes: 35000,
      engagement: 97,
      startingBid: "$5,000",
      available: "12 guitars",
      type: "collectible"
    }
  ];

  // Categories with icons
  const categories = [
    { id: 'all', name: 'All Categories', icon: Target, count: 'Everything' },
    { id: 'music', name: 'Music & Entertainment', icon: Music, count: '2.4K' },
    { id: 'sports', name: 'Sports & Athletes', icon: Trophy, count: '1.8K' },
    { id: 'celebrity', name: 'Celebrity & Influencer', icon: Crown, count: '3.1K' },
    { id: 'brands', name: 'Brands & Products', icon: ShoppingBag, count: '4.2K' },
    { id: 'collectibles', name: 'Collectibles & Digital Art', icon: Palette, count: '5.7K' },
    { id: 'investment', name: 'Investment Opportunities', icon: Briefcase, count: '892' },
    { id: 'gaming', name: 'Gaming & Digital', icon: Gamepad2, count: '1.5K' }
  ];

  // Discovery feed items
  const discoveryItems = [
    {
      id: 1,
      title: "Supreme x Louis Vuitton Drop #3",
      description: "Vote on the next colorway for this exclusive collaboration",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600",
      category: "Fashion",
      type: "vote",
      engagement: { likes: 12340, shares: 2891, comments: 756 },
      timeLeft: "3h 22m",
      status: "Voting Open"
    },
    {
      id: 2,
      title: "Lionel Messi World Cup Final Jersey",
      description: "NFT + Physical combo, authenticated and certified",
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600",
      category: "Sports",
      type: "auction",
      currentBid: "$25,000",
      bidders: 47,
      timeLeft: "2d 15h",
      rarity: "1 of 1"
    },
    {
      id: 3,
      title: "PlayStation x Jordan Collaboration",
      description: "Design contest - Win $10K and see your design produced",
      image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=600",
      category: "Gaming",
      type: "contest",
      submissions: 1247,
      prize: "$10,000",
      deadline: "12 days",
      participants: 891
    }
  ];

  // Investment opportunities
  const investmentOpportunities = [
    {
      id: 1,
      title: "Emerging Music Artist Portfolio",
      description: "Diversified portfolio of rising musicians across genres",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400",
      projectedReturn: "12%",
      risk: "Medium",
      minInvestment: "$500",
      currentFunding: 75,
      timeLeft: "18 days",
      investors: 234
    },
    {
      id: 2,
      title: "Vintage Comic Book Collection Fund",
      description: "Conservative growth through rare comic acquisitions",
      image: "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=400",
      projectedReturn: "8%",
      risk: "Low",
      minInvestment: "$1,000",
      currentFunding: 89,
      timeLeft: "8 days",
      investors: 156
    }
  ];

  // New interactive content data
  const scratchOffContent = [
    {
      title: "Mystery Celebrity Drop",
      description: "Exclusive signed merchandise from a top celebrity",
      reward: "50% OFF First Purchase",
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400"
    },
    {
      title: "Limited Edition Collectible",
      description: "Rare sports memorabilia unlock",
      reward: "Free Premium Access",
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400"
    }
  ];

  const countdownItems = [
    {
      title: "Exclusive Nike x Celebrity Drop",
      endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400",
      urgencyLevel: 'high' as const
    },
    {
      title: "Investment Window Closing",
      endTime: new Date(Date.now() + 5 * 60 * 60 * 1000), // 5 hours
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400",
      urgencyLevel: 'high' as const
    }
  ];

  const designContests = [
    {
      id: '1',
      title: 'Design the Next Viral Meme Template',
      description: 'Create a meme template that could become the next internet sensation',
      prize: '$5,000 + Royalties',
      deadline: '15 days left',
      submissions: 847,
      maxSubmissions: 1000,
      topDesigns: [
        {
          id: 'd1',
          image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200',
          votes: 234,
          designer: 'MemeKing2024'
        },
        {
          id: 'd2',
          image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=200',
          votes: 189,
          designer: 'ViralCreator'
        },
        {
          id: 'd3',
          image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=200',
          votes: 156,
          designer: 'DesignGuru'
        }
      ]
    }
  ];

  const portfolioItems = [
    {
      id: 'p1',
      name: 'Taylor Swift Signed Guitar',
      type: 'collectible' as const,
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200',
      purchasePrice: 5000,
      currentValue: 6500,
      change: 30.0,
      rarity: 'Ultra Rare'
    },
    {
      id: 'p2',
      name: 'Music Artist Portfolio Fund',
      type: 'investment' as const,
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200',
      purchasePrice: 1000,
      currentValue: 1120,
      change: 12.0,
      return: '12% APY'
    }
  ];

  const handleVote = (itemId: number) => {
    setUserPoints(prev => prev + 10);
    console.log(`Voted for item ${itemId}`);
  };

  const handleLike = (itemId: number) => {
    setUserPoints(prev => prev + 5);
    console.log(`Liked item ${itemId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      <Navigation />
      
      {/* Hero Section - Enhanced with Interactive Elements */}
      <section className="py-12 bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 text-white relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-20 w-24 h-24 bg-yellow-300 rounded-full animate-bounce"></div>
          <div className="absolute bottom-20 left-1/3 w-40 h-40 bg-pink-300 rounded-full animate-pulse"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold mb-4 animate-fade-in">IP Universe Hub</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Discover, engage, and invest in the hottest intellectual property launches
            </p>
            
            {/* Interactive Achievement Banner */}
            <div className="mt-8 inline-block">
              <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <Trophy className="h-8 w-8 text-yellow-300" />
                    <div>
                      <h3 className="font-bold">Daily Achievement Unlocked!</h3>
                      <p className="text-sm opacity-90">You've discovered 3 new IPs today</p>
                    </div>
                    <Badge className="bg-yellow-500 text-black animate-pulse">
                      +100 XP
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* User Stats Bar */}
          <div className="flex justify-center mb-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3 flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-yellow-300" />
                <span className="font-semibold">{userPoints.toLocaleString()} pts</span>
              </div>
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-orange-300" />
                <span className="font-semibold">Level {userLevel}</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-blue-300" />
                <span className="font-semibold">{dailyStreak} day streak</span>
              </div>
            </div>
          </div>

          {/* Trending Carousel */}
          <Carousel className="max-w-6xl mx-auto">
            <CarouselContent>
              {trendingLaunches.map((launch) => (
                <CarouselItem key={launch.id} className="md:basis-1/2 lg:basis-1/3">
                  <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white overflow-hidden hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                    <div className="relative">
                      <img 
                        src={launch.image} 
                        alt={launch.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-red-500 text-white animate-pulse">
                          <Clock className="h-3 w-3 mr-1" />
                          {launch.timeLeft}
                        </Badge>
                      </div>
                      <div className="absolute bottom-4 left-4">
                        <Badge className="bg-black/50 text-white">
                          {launch.category}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-bold text-lg mb-2">{launch.title}</h3>
                      {launch.artist && (
                        <p className="text-sm opacity-90 mb-3">by {launch.artist}</p>
                      )}
                      
                      {/* Voting Progress */}
                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-1">
                          <span>Votes: {launch.votes.toLocaleString()}</span>
                          <span>{Math.round((launch.votes / launch.totalVotes) * 100)}%</span>
                        </div>
                        <Progress 
                          value={(launch.votes / launch.totalVotes) * 100} 
                          className="h-2 bg-white/20"
                        />
                      </div>

                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          className="flex-1 bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600"
                          onClick={() => handleVote(launch.id)}
                        >
                          <Vote className="h-4 w-4 mr-1" />
                          Vote Now
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="border-white/50 text-white hover:bg-white/20"
                        >
                          Early Access
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="py-8 bg-white shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <Button
                  key={category.id}
                  variant={activeCategory === category.id ? "default" : "outline"}
                  className={`flex items-center gap-2 transition-all duration-300 ${
                    activeCategory === category.id 
                      ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white transform scale-105" 
                      : "hover:scale-105"
                  }`}
                  onClick={() => setActiveCategory(category.id)}
                >
                  <IconComponent className="h-4 w-4" />
                  <span className="hidden sm:inline">{category.name}</span>
                  <Badge variant="secondary" className="text-xs">
                    {category.count}
                  </Badge>
                </Button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* New Interactive Features Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Interactive Experiences
          </h2>
          
          <Tabs defaultValue="scratch" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="scratch">Scratch & Win</TabsTrigger>
              <TabsTrigger value="countdown">Live Drops</TabsTrigger>
              <TabsTrigger value="contests">Design Contests</TabsTrigger>
              <TabsTrigger value="portfolio">My Portfolio</TabsTrigger>
            </TabsList>
            
            <TabsContent value="scratch" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {scratchOffContent.map((content, index) => (
                  <ScratchOffReveal
                    key={index}
                    content={content}
                    onReveal={() => {
                      setUserPoints(prev => prev + 50);
                      console.log('Scratch revealed!');
                    }}
                  />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="countdown" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {countdownItems.map((item, index) => (
                  <CountdownTimer
                    key={index}
                    title={item.title}
                    endTime={item.endTime}
                    image={item.image}
                    urgencyLevel={item.urgencyLevel}
                    onTimeUp={() => console.log('Timer finished!')}
                  />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="contests" className="mt-6">
              <div className="space-y-6">
                {designContests.map((contest) => (
                  <DesignContest
                    key={contest.id}
                    contest={contest}
                    onSubmit={(contestId) => console.log('Submit to contest:', contestId)}
                    onVote={(designId) => {
                      setUserPoints(prev => prev + 25);
                      console.log('Voted for design:', designId);
                    }}
                  />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="portfolio" className="mt-6">
              <PortfolioTracker
                items={portfolioItems}
                totalValue={7620}
                totalReturn={18.5}
                onAddItem={() => console.log('Add new item')}
                onViewItem={(id) => console.log('View item:', id)}
              />
            </TabsContent>
          </Tabs>
        </section>

        {/* Celebrity Q&A Section */}
        <section className="mb-12">
          <Card className="bg-gradient-to-r from-pink-500 to-purple-600 text-white overflow-hidden">
            <CardContent className="p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Live Celebrity Q&A</h3>
                  <p className="opacity-90">Submit your questions and vote for the best ones!</p>
                </div>
                <MessageCircle className="h-12 w-12 opacity-80" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <h4 className="font-semibold mb-2">Featured: Ask Taylor Swift</h4>
                  <p className="text-sm opacity-90 mb-3">Top voted question gets a video response!</p>
                  <Button className="bg-white/20 hover:bg-white/30 text-white border-white/30">
                    Submit Question
                  </Button>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <h4 className="font-semibold mb-2">Live Now: Dwayne Johnson</h4>
                  <p className="text-sm opacity-90 mb-3">Ask about his latest business ventures</p>
                  <Button className="bg-red-500 hover:bg-red-600 text-white animate-pulse">
                    🔴 Join Live Chat
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Main Discovery Feed */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Trending Now</h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">Hot</Button>
              <Button variant="outline" size="sm">New</Button>
              <Button variant="outline" size="sm">Ending Soon</Button>
            </div>
          </div>

          {/* Discovery Items */}
          <div className="space-y-6">
            {discoveryItems.map((item) => (
              <Card key={item.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] animate-fade-in">
                <div className="md:flex">
                  <div className="md:w-1/3">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-48 md:h-full object-cover"
                    />
                  </div>
                  <div className="md:w-2/3 p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <Badge className="mb-2">{item.category}</Badge>
                        <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                      {item.timeLeft && (
                        <Badge variant="outline" className="text-red-600 border-red-600">
                          <Clock className="h-3 w-3 mr-1" />
                          {item.timeLeft}
                        </Badge>
                      )}
                    </div>

                    {/* Item-specific info */}
                    {item.type === 'vote' && item.engagement && (
                      <div className="mb-4">
                        <div className="flex gap-4 text-sm text-gray-600">
                          <span>{item.engagement.likes.toLocaleString()} likes</span>
                          <span>{item.engagement.shares.toLocaleString()} shares</span>
                          <span>{item.engagement.comments.toLocaleString()} comments</span>
                        </div>
                      </div>
                    )}

                    {item.type === 'auction' && (
                      <div className="mb-4">
                        <div className="flex justify-between items-center">
                          <div>
                            <span className="text-sm text-gray-600">Current Bid</span>
                            <div className="text-2xl font-bold text-green-600">{item.currentBid}</div>
                          </div>
                          <div className="text-right">
                            <span className="text-sm text-gray-600">{item.bidders} bidders</span>
                            {item.rarity && (
                              <div className="text-sm font-semibold text-purple-600">{item.rarity}</div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        className="bg-gradient-to-r from-purple-600 to-blue-600"
                        onClick={() => handleVote(item.id)}
                      >
                        {item.type === 'vote' ? 'Vote' : item.type === 'auction' ? 'Place Bid' : 'Submit'}
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleLike(item.id)}
                      >
                        <Heart className="h-4 w-4 mr-1" />
                        Like
                      </Button>
                      <Button size="sm" variant="outline">
                        <Share2 className="h-4 w-4 mr-1" />
                        Share
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Investment Opportunities */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                Investment Spotlight
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {investmentOpportunities.map((investment) => (
                <div key={investment.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <img 
                    src={investment.image} 
                    alt={investment.title}
                    className="w-full h-32 object-cover rounded-lg mb-3"
                  />
                  <h4 className="font-semibold mb-1">{investment.title}</h4>
                  <p className="text-sm text-gray-600 mb-3">{investment.description}</p>
                  
                  <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                    <div>
                      <span className="text-gray-600">Return:</span>
                      <div className="font-semibold text-green-600">{investment.projectedReturn}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Risk:</span>
                      <div className="font-semibold">{investment.risk}</div>
                    </div>
                  </div>
                  
                  <Progress value={investment.currentFunding} className="mb-2" />
                  <div className="flex justify-between text-xs text-gray-600 mb-3">
                    <span>{investment.currentFunding}% funded</span>
                    <span>{investment.investors} investors</span>
                  </div>
                  
                  <Button size="sm" className="w-full">
                    Invest from {investment.minInvestment}
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Community Challenges */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-orange-600" />
                Weekly Challenges
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg">
                <Trophy className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                <h4 className="font-semibold">Design Contest</h4>
                <p className="text-sm text-gray-600 mb-2">Create the next viral meme template</p>
                <Badge className="bg-orange-100 text-orange-800 mb-3">5 days left</Badge>
                <div className="text-2xl font-bold text-orange-600 mb-2">$2,500 Prize</div>
                <Button size="sm" className="w-full">Join Challenge</Button>
              </div>
              
              <div className="space-y-2">
                <h5 className="font-semibold">Leaderboard</h5>
                <div className="space-y-1">
                  {[
                    { rank: 1, user: "CreativeGuru", points: "2,890 pts" },
                    { rank: 2, user: "DesignMaster", points: "2,745 pts" },
                    { rank: 3, user: "ArtisticSoul", points: "2,650 pts" }
                  ].map((leader) => (
                    <div key={leader.rank} className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs font-bold">
                          {leader.rank}
                        </span>
                        <span>{leader.user}</span>
                      </div>
                      <span className="text-gray-600">{leader.points}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Daily Rewards */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5 text-blue-600" />
                Daily Rewards
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600 mb-2">{dailyStreak}</div>
                <p className="text-sm text-gray-600 mb-3">Day Streak</p>
                <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600">
                  Claim Today's Reward
                </Button>
                <p className="text-xs text-gray-500 mt-2">+50 points for checking in</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default IPUniverseHub;
