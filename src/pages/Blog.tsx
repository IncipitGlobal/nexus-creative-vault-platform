
import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { 
  Search, 
  Calendar, 
  User, 
  MessageCircle, 
  Heart, 
  Share2, 
  BookOpen, 
  TrendingUp,
  Clock,
  Tag,
  Bookmark,
  Send,
  Award,
  PenTool,
  ThumbsUp,
  Eye,
  Filter
} from "lucide-react";

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [likedPosts, setLikedPosts] = useState<number[]>([]);
  const [bookmarkedPosts, setBookmarkedPosts] = useState<number[]>([]);
  const [showWriterApplication, setShowWriterApplication] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [showComments, setShowComments] = useState<number[]>([]);

  // Enhanced mock blog posts data
  const mockPosts = [
    {
      id: 1,
      title: "Understanding Copyright in the Digital Age",
      excerpt: "A comprehensive guide to protecting your digital creative works and understanding your rights as a creator in today's digital landscape.",
      content: "Full article content would go here...",
      author: {
        name: "Dr. Sarah Mitchell",
        role: "IP Legal Expert",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100",
        verified: true
      },
      date: "2024-03-15",
      readTime: "8 min read",
      category: "Legal Updates",
      tags: ["Copyright", "Digital Rights", "Legal"],
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
      likes: 245,
      comments: 32,
      shares: 18,
      views: 1205,
      featured: true,
      trending: false,
      bookmarks: 67
    },
    {
      id: 2,
      title: "Success Story: From Local Artist to Global Brand",
      excerpt: "How Maria Rodriguez built her art empire using IP protection and strategic licensing, generating over $500K in revenue in just two years.",
      content: "Full article content would go here...",
      author: {
        name: "Maria Rodriguez",
        role: "Digital Artist",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
        verified: true
      },
      date: "2024-03-12",
      readTime: "6 min read",
      category: "Success Stories",
      tags: ["Success Story", "Artist", "Licensing"],
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600",
      likes: 189,
      comments: 24,
      shares: 15,
      views: 892,
      featured: false,
      trending: true,
      bookmarks: 43
    },
    {
      id: 3,
      title: "AI and Creative IP: Navigating the New Frontier",
      excerpt: "Exploring the intersection of artificial intelligence and intellectual property, and what creators need to know about AI-generated content.",
      content: "Full article content would go here...",
      author: {
        name: "Alex Chen",
        role: "Technology Analyst",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
        verified: true
      },
      date: "2024-03-10",
      readTime: "10 min read",
      category: "Industry Insights",
      tags: ["AI", "Technology", "Future"],
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=600",
      likes: 312,
      comments: 45,
      shares: 28,
      views: 1567,
      featured: true,
      trending: true,
      bookmarks: 89
    }
  ];

  const categories = [
    "all",
    "Industry Insights", 
    "Success Stories", 
    "Legal Updates", 
    "Platform Updates", 
    "Guest Posts"
  ];

  const tags = ["Copyright", "AI", "Licensing", "Digital Rights", "Success Story", "Technology", "Legal", "Strategy"];

  const featuredPosts = mockPosts.filter(post => post.featured);
  const trendingPosts = mockPosts.filter(post => post.trending);
  const filteredPosts = mockPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.author.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleLike = (id: number) => {
    setLikedPosts(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const toggleBookmark = (id: number) => {
    setBookmarkedPosts(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const toggleComments = (id: number) => {
    setShowComments(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">IGL Nexus Blog</h1>
              <p className="text-gray-600">Latest insights, tutorials, and updates from the creative IP world</p>
            </div>
            <Dialog open={showWriterApplication} onOpenChange={setShowWriterApplication}>
              <DialogTrigger asChild>
                <Button className="bg-purple-600 hover:bg-purple-700">
                  <PenTool className="h-4 w-4 mr-2" />
                  Become a Writer
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Apply to Become a Writer</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="writer-name">Full Name</Label>
                    <Input id="writer-name" placeholder="Enter your full name" />
                  </div>
                  <div>
                    <Label htmlFor="writer-email">Email</Label>
                    <Input id="writer-email" type="email" placeholder="your.email@example.com" />
                  </div>
                  <div>
                    <Label htmlFor="writer-expertise">Area of Expertise</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your expertise" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="legal">Legal & IP Law</SelectItem>
                        <SelectItem value="business">Business Strategy</SelectItem>
                        <SelectItem value="technology">Technology & AI</SelectItem>
                        <SelectItem value="creative">Creative Industries</SelectItem>
                        <SelectItem value="marketing">Marketing & Licensing</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="writer-bio">Professional Bio</Label>
                    <Textarea 
                      id="writer-bio" 
                      placeholder="Tell us about your background and expertise..."
                      rows={4}
                    />
                  </div>
                  <div>
                    <Label htmlFor="writing-samples">Portfolio/Writing Samples</Label>
                    <Input id="writing-samples" placeholder="Links to your published work" />
                  </div>
                  <div>
                    <Label htmlFor="article-ideas">Article Ideas</Label>
                    <Textarea 
                      id="article-ideas" 
                      placeholder="Share 2-3 article ideas you'd like to write about..."
                      rows={3}
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setShowWriterApplication(false)}>
                      Cancel
                    </Button>
                    <Button className="bg-purple-600 hover:bg-purple-700">
                      <Send className="h-4 w-4 mr-2" />
                      Submit Application
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Enhanced Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search articles, authors, or topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-48">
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
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="latest" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="latest">Latest ({filteredPosts.length})</TabsTrigger>
                <TabsTrigger value="featured">Featured ({featuredPosts.length})</TabsTrigger>
                <TabsTrigger value="trending">Trending ({trendingPosts.length})</TabsTrigger>
                <TabsTrigger value="popular">Popular</TabsTrigger>
              </TabsList>

              <TabsContent value="latest" className="space-y-6">
                <div className="space-y-6">
                  {filteredPosts.map((post) => (
                    <Card key={post.id} className="hover:shadow-lg transition-all duration-300 group">
                      <div className="md:flex">
                        <div className="md:w-1/3 relative">
                          <img 
                            src={post.image} 
                            alt={post.title}
                            className="w-full h-48 md:h-full object-cover rounded-l-lg"
                          />
                          {post.featured && (
                            <Badge className="absolute top-2 left-2 bg-purple-600">
                              <Award className="h-3 w-3 mr-1" />
                              Featured
                            </Badge>
                          )}
                          {post.trending && (
                            <Badge className="absolute top-2 right-2 bg-orange-600">
                              <TrendingUp className="h-3 w-3 mr-1" />
                              Trending
                            </Badge>
                          )}
                        </div>
                        <div className="md:w-2/3 p-6">
                          <div className="flex items-center gap-2 mb-3">
                            <Badge variant="outline">{post.category}</Badge>
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                              <span className="flex items-center gap-1">
                                <Eye className="h-4 w-4" />
                                {post.views}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                {post.readTime}
                              </span>
                            </div>
                          </div>
                          
                          <h2 className="text-xl font-semibold mb-3 group-hover:text-purple-600 transition-colors cursor-pointer">
                            {post.title}
                          </h2>
                          
                          <p className="text-gray-600 mb-4 line-clamp-2">{post.excerpt}</p>
                          
                          <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                            <div className="flex items-center gap-2">
                              <Avatar className="h-6 w-6">
                                <AvatarImage src={post.author.avatar} />
                                <AvatarFallback>{post.author.name[0]}</AvatarFallback>
                              </Avatar>
                              <span>{post.author.name}</span>
                              {post.author.verified && (
                                <Award className="h-3 w-3 text-blue-500" />
                              )}
                            </div>
                            <span className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {post.date}
                            </span>
                          </div>
                          
                          <div className="flex gap-1 mb-4">
                            {post.tags.slice(0, 3).map((tag, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <Button 
                                variant={likedPosts.includes(post.id) ? "default" : "outline"}
                                size="sm"
                                onClick={() => toggleLike(post.id)}
                                className={likedPosts.includes(post.id) ? "bg-red-500 hover:bg-red-600 text-white" : ""}
                              >
                                <Heart className={`h-4 w-4 mr-1 ${likedPosts.includes(post.id) ? "fill-white" : ""}`} />
                                {post.likes + (likedPosts.includes(post.id) ? 1 : 0)}
                              </Button>
                              
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => toggleComments(post.id)}
                              >
                                <MessageCircle className="h-4 w-4 mr-1" />
                                {post.comments}
                              </Button>
                              
                              <Button 
                                variant={bookmarkedPosts.includes(post.id) ? "default" : "outline"}
                                size="sm"
                                onClick={() => toggleBookmark(post.id)}
                                className={bookmarkedPosts.includes(post.id) ? "bg-purple-600 hover:bg-purple-700 text-white" : ""}
                              >
                                <Bookmark className={`h-4 w-4 mr-1 ${bookmarkedPosts.includes(post.id) ? "fill-white" : ""}`} />
                                {post.bookmarks + (bookmarkedPosts.includes(post.id) ? 1 : 0)}
                              </Button>
                              
                              <Button variant="outline" size="sm">
                                <Share2 className="h-4 w-4 mr-1" />
                                {post.shares}
                              </Button>
                            </div>
                            
                            <Button variant="outline">Read More</Button>
                          </div>

                          {/* Comments Section */}
                          {showComments.includes(post.id) && (
                            <div className="mt-6 pt-6 border-t">
                              <h4 className="font-semibold mb-4">Comments ({post.comments})</h4>
                              
                              {/* Sample Comments */}
                              <div className="space-y-4 mb-4">
                                <div className="flex gap-3">
                                  <Avatar className="h-8 w-8">
                                    <AvatarFallback>JD</AvatarFallback>
                                  </Avatar>
                                  <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                      <span className="font-medium text-sm">John Doe</span>
                                      <span className="text-xs text-gray-500">2 hours ago</span>
                                    </div>
                                    <p className="text-sm text-gray-700">Great article! This really helped me understand the complexities of IP law in the digital space.</p>
                                    <div className="flex items-center gap-2 mt-2">
                                      <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                                        <ThumbsUp className="h-3 w-3 mr-1" />
                                        5
                                      </Button>
                                      <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                                        Reply
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                                
                                <div className="flex gap-3">
                                  <Avatar className="h-8 w-8">
                                    <AvatarFallback>SM</AvatarFallback>
                                  </Avatar>
                                  <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                      <span className="font-medium text-sm">Sarah Miller</span>
                                      <span className="text-xs text-gray-500">5 hours ago</span>
                                    </div>
                                    <p className="text-sm text-gray-700">As a creator, this information is invaluable. Thank you for breaking it down so clearly!</p>
                                    <div className="flex items-center gap-2 mt-2">
                                      <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                                        <ThumbsUp className="h-3 w-3 mr-1" />
                                        12
                                      </Button>
                                      <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                                        Reply
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              
                              {/* Add Comment */}
                              <div className="flex gap-3">
                                <Avatar className="h-8 w-8">
                                  <AvatarFallback>YU</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                  <Textarea 
                                    placeholder="Share your thoughts..."
                                    value={newComment}
                                    onChange={(e) => setNewComment(e.target.value)}
                                    className="mb-2"
                                  />
                                  <Button size="sm">
                                    <Send className="h-4 w-4 mr-2" />
                                    Post Comment
                                  </Button>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="featured" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {featuredPosts.map((post) => (
                    <Card key={post.id} className="hover:shadow-lg transition-shadow cursor-pointer border-purple-200">
                      <div className="relative">
                        <img 
                          src={post.image} 
                          alt={post.title}
                          className="w-full h-48 object-cover rounded-t-lg"
                        />
                        <Badge className="absolute top-2 left-2 bg-purple-600">
                          <Award className="h-3 w-3 mr-1" />
                          Featured
                        </Badge>
                        <div className="absolute top-2 right-2 flex gap-1">
                          <Button 
                            size="sm" 
                            variant={likedPosts.includes(post.id) ? "default" : "secondary"}
                            className={`h-8 w-8 p-0 ${likedPosts.includes(post.id) ? "bg-red-500 hover:bg-red-600" : ""}`}
                            onClick={(e) => {
                              e.preventDefault();
                              toggleLike(post.id);
                            }}
                          >
                            <Heart className={`h-4 w-4 ${likedPosts.includes(post.id) ? "fill-white" : ""}`} />
                          </Button>
                          <Button 
                            size="sm" 
                            variant={bookmarkedPosts.includes(post.id) ? "default" : "secondary"}
                            className={`h-8 w-8 p-0 ${bookmarkedPosts.includes(post.id) ? "bg-purple-600 hover:bg-purple-700" : ""}`}
                            onClick={(e) => {
                              e.preventDefault();
                              toggleBookmark(post.id);
                            }}
                          >
                            <Bookmark className={`h-4 w-4 ${bookmarkedPosts.includes(post.id) ? "fill-white" : ""}`} />
                          </Button>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <Badge variant="outline" className="mb-2">{post.category}</Badge>
                        <h3 className="font-semibold text-lg mb-2 hover:text-purple-600 transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{post.excerpt}</p>
                        
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                          <Avatar className="h-5 w-5">
                            <AvatarImage src={post.author.avatar} />
                            <AvatarFallback>{post.author.name[0]}</AvatarFallback>
                          </Avatar>
                          <span>{post.author.name}</span>
                          <span>•</span>
                          <Clock className="h-4 w-4" />
                          <span>{post.readTime}</span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <Heart className="h-4 w-4" />
                              {post.likes}
                            </span>
                            <span className="flex items-center gap-1">
                              <MessageCircle className="h-4 w-4" />
                              {post.comments}
                            </span>
                            <span className="flex items-center gap-1">
                              <Eye className="h-4 w-4" />
                              {post.views}
                            </span>
                          </div>
                          <Button variant="outline" size="sm">Read More</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="trending" className="space-y-6">
                <div className="space-y-4">
                  {trendingPosts.map((post, index) => (
                    <Card key={post.id} className="hover:shadow-lg transition-shadow cursor-pointer border-orange-200">
                      <CardContent className="p-4">
                        <div className="flex items-start gap-4">
                          <div className="flex items-center justify-center w-8 h-8 bg-orange-100 text-orange-600 rounded-full font-bold text-sm">
                            {index + 1}
                          </div>
                          <img 
                            src={post.image} 
                            alt={post.title}
                            className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                          />
                          <div className="flex-1">
                            <Badge className="mb-2 bg-orange-600">
                              <TrendingUp className="h-3 w-3 mr-1" />
                              Trending
                            </Badge>
                            <h3 className="font-semibold mb-2 hover:text-purple-600 transition-colors">
                              {post.title}
                            </h3>
                            <div className="flex items-center gap-4 text-sm text-gray-500 mb-2">
                              <span className="flex items-center gap-1">
                                <User className="h-4 w-4" />
                                {post.author.name}
                              </span>
                              <span className="flex items-center gap-1">
                                <TrendingUp className="h-4 w-4" />
                                {post.likes + post.comments + post.shares} interactions
                              </span>
                              <span className="flex items-center gap-1">
                                <Eye className="h-4 w-4" />
                                {post.views} views
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button 
                                variant={likedPosts.includes(post.id) ? "default" : "outline"}
                                size="sm"
                                onClick={() => toggleLike(post.id)}
                                className={likedPosts.includes(post.id) ? "bg-red-500 hover:bg-red-600 text-white" : ""}
                              >
                                <Heart className={`h-4 w-4 ${likedPosts.includes(post.id) ? "fill-white" : ""}`} />
                              </Button>
                              <Button 
                                variant={bookmarkedPosts.includes(post.id) ? "default" : "outline"}
                                size="sm"
                                onClick={() => toggleBookmark(post.id)}
                                className={bookmarkedPosts.includes(post.id) ? "bg-purple-600 hover:bg-purple-700 text-white" : ""}
                              >
                                <Bookmark className={`h-4 w-4 ${bookmarkedPosts.includes(post.id) ? "fill-white" : ""}`} />
                              </Button>
                              <Button variant="outline" size="sm">Read More</Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="popular" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {mockPosts.sort((a, b) => (b.likes + b.comments + b.views) - (a.likes + a.comments + a.views)).map((post) => (
                    <Card key={post.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                      <div className="relative">
                        <img 
                          src={post.image} 
                          alt={post.title}
                          className="w-full h-40 object-cover rounded-t-lg"
                        />
                        <div className="absolute top-2 right-2 flex gap-1">
                          <Button 
                            size="sm" 
                            variant={likedPosts.includes(post.id) ? "default" : "secondary"}
                            className={`h-8 w-8 p-0 ${likedPosts.includes(post.id) ? "bg-red-500 hover:bg-red-600" : ""}`}
                            onClick={(e) => {
                              e.preventDefault();
                              toggleLike(post.id);
                            }}
                          >
                            <Heart className={`h-4 w-4 ${likedPosts.includes(post.id) ? "fill-white" : ""}`} />
                          </Button>
                          <Button 
                            size="sm" 
                            variant={bookmarkedPosts.includes(post.id) ? "default" : "secondary"}
                            className={`h-8 w-8 p-0 ${bookmarkedPosts.includes(post.id) ? "bg-purple-600 hover:bg-purple-700" : ""}`}
                            onClick={(e) => {
                              e.preventDefault();
                              toggleBookmark(post.id);
                            }}
                          >
                            <Bookmark className={`h-4 w-4 ${bookmarkedPosts.includes(post.id) ? "fill-white" : ""}`} />
                          </Button>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <Badge variant="outline" className="mb-2">{post.category}</Badge>
                        <h3 className="font-semibold mb-2 hover:text-purple-600 transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                          <Avatar className="h-5 w-5">
                            <AvatarImage src={post.author.avatar} />
                            <AvatarFallback>{post.author.name[0]}</AvatarFallback>
                          </Avatar>
                          <span>{post.author.name}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Eye className="h-4 w-4" />
                            {post.views}
                          </span>
                          <span className="flex items-center gap-1">
                            <Heart className="h-4 w-4" />
                            {post.likes}
                          </span>
                          <span className="flex items-center gap-1">
                            <MessageCircle className="h-4 w-4" />
                            {post.comments}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Enhanced Sidebar */}
          <div className="space-y-6">
            {/* Writer Application CTA */}
            <Card className="bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2 text-purple-800">
                  <PenTool className="h-5 w-5" />
                  Join Our Writers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-purple-700 mb-4">
                  Share your expertise with the IGL Nexus community and help educate creators worldwide.
                </p>
                <Button 
                  className="w-full bg-purple-600 hover:bg-purple-700"
                  onClick={() => setShowWriterApplication(true)}
                >
                  Apply Now
                </Button>
              </CardContent>
            </Card>

            {/* Newsletter Signup */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Stay Updated</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Get the latest IP insights and platform updates delivered to your inbox.
                </p>
                <div className="space-y-2">
                  <Input placeholder="Enter your email" type="email" />
                  <Button className="w-full bg-purple-600 hover:bg-purple-700">
                    Subscribe
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Popular Tags */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Tag className="h-5 w-5" />
                  Popular Tags
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Badge 
                      key={tag} 
                      variant="outline" 
                      className="cursor-pointer hover:bg-purple-100 hover:border-purple-300 transition-colors"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Comments */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Recent Comments
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-sm">
                    <div className="flex items-center gap-2 mb-1">
                      <Avatar className="h-6 w-6">
                        <AvatarFallback>SK</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">Sarah K.</span>
                    </div>
                    <p className="text-gray-600 mb-1">"Great insights on AI and creativity!"</p>
                    <p className="text-xs text-gray-500">on AI and Creative IP</p>
                  </div>
                  <div className="text-sm">
                    <div className="flex items-center gap-2 mb-1">
                      <Avatar className="h-6 w-6">
                        <AvatarFallback>MR</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">Mike R.</span>
                    </div>
                    <p className="text-gray-600 mb-1">"This helped me understand licensing better."</p>
                    <p className="text-xs text-gray-500">on Economics of Creative Licensing</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Archive */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Archive
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between hover:bg-gray-50 p-2 rounded cursor-pointer">
                    <span>March 2024</span>
                    <span className="text-gray-500">12 posts</span>
                  </div>
                  <div className="flex justify-between hover:bg-gray-50 p-2 rounded cursor-pointer">
                    <span>February 2024</span>
                    <span className="text-gray-500">8 posts</span>
                  </div>
                  <div className="flex justify-between hover:bg-gray-50 p-2 rounded cursor-pointer">
                    <span>January 2024</span>
                    <span className="text-gray-500">15 posts</span>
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

export default Blog;
