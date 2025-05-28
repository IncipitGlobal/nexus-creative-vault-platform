
import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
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
  Tag
} from "lucide-react";

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Mock blog posts data
  const mockPosts = [
    {
      id: 1,
      title: "Understanding Copyright in the Digital Age",
      excerpt: "A comprehensive guide to protecting your digital creative works and understanding your rights as a creator in today's digital landscape.",
      content: "Full article content would go here...",
      author: "Dr. Sarah Mitchell",
      authorRole: "IP Legal Expert",
      date: "2024-03-15",
      readTime: "8 min read",
      category: "Legal Updates",
      tags: ["Copyright", "Digital Rights", "Legal"],
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
      likes: 245,
      comments: 32,
      shares: 18,
      featured: true
    },
    {
      id: 2,
      title: "Success Story: From Local Artist to Global Brand",
      excerpt: "How Maria Rodriguez built her art empire using IP protection and strategic licensing, generating over $500K in revenue in just two years.",
      content: "Full article content would go here...",
      author: "Maria Rodriguez",
      authorRole: "Digital Artist",
      date: "2024-03-12",
      readTime: "6 min read",
      category: "Success Stories",
      tags: ["Success Story", "Artist", "Licensing"],
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600",
      likes: 189,
      comments: 24,
      shares: 15,
      featured: false
    },
    {
      id: 3,
      title: "AI and Creative IP: Navigating the New Frontier",
      excerpt: "Exploring the intersection of artificial intelligence and intellectual property, and what creators need to know about AI-generated content.",
      content: "Full article content would go here...",
      author: "Alex Chen",
      authorRole: "Technology Analyst",
      date: "2024-03-10",
      readTime: "10 min read",
      category: "Industry Insights",
      tags: ["AI", "Technology", "Future"],
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=600",
      likes: 312,
      comments: 45,
      shares: 28,
      featured: true
    },
    {
      id: 4,
      title: "Platform Update: New Co-Creation Features",
      excerpt: "Introducing enhanced collaboration tools, improved file sharing, and new revenue sharing models for creative partnerships.",
      content: "Full article content would go here...",
      author: "IGL Nexus Team",
      authorRole: "Product Team",
      date: "2024-03-08",
      readTime: "4 min read",
      category: "Platform Updates",
      tags: ["Updates", "Features", "Co-Creation"],
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600",
      likes: 156,
      comments: 19,
      shares: 12,
      featured: false
    },
    {
      id: 5,
      title: "The Economics of Creative Licensing",
      excerpt: "Understanding pricing strategies, market dynamics, and how to maximize revenue from your intellectual property portfolio.",
      content: "Full article content would go here...",
      author: "Michael Torres",
      authorRole: "Business Strategist",
      date: "2024-03-05",
      readTime: "12 min read",
      category: "Industry Insights",
      tags: ["Economics", "Licensing", "Strategy"],
      image: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=600",
      likes: 278,
      comments: 41,
      shares: 23,
      featured: false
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
  const filteredPosts = mockPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const trendingPosts = mockPosts.sort((a, b) => (b.likes + b.comments + b.shares) - (a.likes + a.comments + a.shares)).slice(0, 5);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">IGL Nexus Blog</h1>
          <p className="text-gray-600">Latest insights, tutorials, and updates from the creative IP world</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full md:w-48">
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

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="latest" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="latest">Latest Posts</TabsTrigger>
                <TabsTrigger value="featured">Featured</TabsTrigger>
                <TabsTrigger value="trending">Trending</TabsTrigger>
              </TabsList>

              <TabsContent value="latest" className="space-y-6">
                <div className="space-y-6">
                  {filteredPosts.map((post) => (
                    <Card key={post.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                      <div className="md:flex">
                        <div className="md:w-1/3">
                          <img 
                            src={post.image} 
                            alt={post.title}
                            className="w-full h-48 md:h-full object-cover rounded-l-lg"
                          />
                        </div>
                        <div className="md:w-2/3 p-6">
                          <div className="flex items-center gap-2 mb-3">
                            <Badge variant="outline">{post.category}</Badge>
                            {post.featured && (
                              <Badge className="bg-purple-100 text-purple-800">Featured</Badge>
                            )}
                          </div>
                          
                          <h2 className="text-xl font-semibold mb-3 hover:text-purple-600 transition-colors">
                            {post.title}
                          </h2>
                          
                          <p className="text-gray-600 mb-4 line-clamp-2">{post.excerpt}</p>
                          
                          <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                            <div className="flex items-center gap-1">
                              <User className="h-4 w-4" />
                              <span>{post.author}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              <span>{post.date}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              <span>{post.readTime}</span>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex gap-1">
                              {post.tags.slice(0, 3).map((tag, index) => (
                                <Badge key={index} variant="secondary" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                            
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                              <span className="flex items-center gap-1">
                                <Heart className="h-4 w-4" />
                                {post.likes}
                              </span>
                              <span className="flex items-center gap-1">
                                <MessageCircle className="h-4 w-4" />
                                {post.comments}
                              </span>
                              <span className="flex items-center gap-1">
                                <Share2 className="h-4 w-4" />
                                {post.shares}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="featured" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {featuredPosts.map((post) => (
                    <Card key={post.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                      <div className="relative">
                        <img 
                          src={post.image} 
                          alt={post.title}
                          className="w-full h-48 object-cover rounded-t-lg"
                        />
                        <Badge className="absolute top-2 right-2 bg-purple-600">Featured</Badge>
                      </div>
                      <CardContent className="p-4">
                        <Badge variant="outline" className="mb-2">{post.category}</Badge>
                        <h3 className="font-semibold text-lg mb-2 hover:text-purple-600 transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{post.excerpt}</p>
                        
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                          <User className="h-4 w-4" />
                          <span>{post.author}</span>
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
                    <Card key={post.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                      <CardContent className="p-4">
                        <div className="flex items-start gap-4">
                          <div className="flex items-center justify-center w-8 h-8 bg-purple-100 text-purple-600 rounded-full font-bold text-sm">
                            {index + 1}
                          </div>
                          <img 
                            src={post.image} 
                            alt={post.title}
                            className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                          />
                          <div className="flex-1">
                            <Badge variant="outline" className="mb-2">{post.category}</Badge>
                            <h3 className="font-semibold mb-2 hover:text-purple-600 transition-colors">
                              {post.title}
                            </h3>
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                              <span className="flex items-center gap-1">
                                <User className="h-4 w-4" />
                                {post.author}
                              </span>
                              <span className="flex items-center gap-1">
                                <TrendingUp className="h-4 w-4" />
                                {post.likes + post.comments + post.shares} interactions
                              </span>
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

          {/* Sidebar */}
          <div className="space-y-6">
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
                      className="cursor-pointer hover:bg-purple-100 hover:border-purple-300"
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
                    <p className="font-medium">Sarah K.</p>
                    <p className="text-gray-600">"Great insights on AI and creativity!"</p>
                    <p className="text-xs text-gray-500">on AI and Creative IP</p>
                  </div>
                  <div className="text-sm">
                    <p className="font-medium">Mike R.</p>
                    <p className="text-gray-600">"This helped me understand licensing better."</p>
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
                  <div className="flex justify-between">
                    <span>March 2024</span>
                    <span className="text-gray-500">12 posts</span>
                  </div>
                  <div className="flex justify-between">
                    <span>February 2024</span>
                    <span className="text-gray-500">8 posts</span>
                  </div>
                  <div className="flex justify-between">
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
