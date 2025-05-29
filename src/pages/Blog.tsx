
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Calendar, Clock, Search, Filter, User, ArrowRight, TrendingUp, Star, Bookmark } from 'lucide-react';

const Blog = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'IP Protection', 'Market Trends', 'Tutorials', 'Success Stories', 'Legal Updates'];

  const featuredArticle = {
    id: 1,
    title: "The Future of IP Protection: Blockchain Technology Revolutionizing Creative Rights",
    excerpt: "Discover how blockchain technology is transforming intellectual property protection, offering unprecedented security and transparency for creators worldwide.",
    author: "Dr. Sarah Chen",
    authorImage: "/placeholder.svg",
    date: "2024-03-15",
    readTime: "8 min read",
    category: "IP Protection",
    image: "/placeholder.svg",
    trending: true
  };

  const articles = [
    {
      id: 2,
      title: "AI-Powered Market Valuation: Understanding Your IP Worth",
      excerpt: "Learn how artificial intelligence is revolutionizing IP valuation, providing real-time market insights and accurate asset pricing.",
      author: "Michael Rodriguez",
      authorImage: "/placeholder.svg",
      date: "2024-03-12",
      readTime: "6 min read",
      category: "Market Trends",
      image: "/placeholder.svg"
    },
    {
      id: 3,
      title: "Global IP Registration: A Step-by-Step Guide",
      excerpt: "Complete walkthrough of international IP registration processes, covering 195+ countries and jurisdictions.",
      author: "Emma Thompson",
      authorImage: "/placeholder.svg",
      date: "2024-03-10",
      readTime: "12 min read",
      category: "Tutorials",
      image: "/placeholder.svg"
    },
    {
      id: 4,
      title: "Success Story: How Lisa Built a $2M IP Portfolio",
      excerpt: "From freelance designer to IP mogul - discover the strategies that helped Lisa monetize her creative assets.",
      author: "James Wilson",
      authorImage: "/placeholder.svg",
      date: "2024-03-08",
      readTime: "10 min read",
      category: "Success Stories",
      image: "/placeholder.svg"
    },
    {
      id: 5,
      title: "New EU Copyright Laws: What Creators Need to Know",
      excerpt: "Breaking down the latest European Union copyright legislation and its impact on digital creators.",
      author: "Dr. Anna Schmidt",
      authorImage: "/placeholder.svg",
      date: "2024-03-05",
      readTime: "7 min read",
      category: "Legal Updates",
      image: "/placeholder.svg"
    },
    {
      id: 6,
      title: "Co-Creation Projects: Maximizing Collaborative Value",
      excerpt: "Best practices for managing intellectual property in collaborative creative projects and partnerships.",
      author: "David Kim",
      authorImage: "/placeholder.svg",
      date: "2024-03-03",
      readTime: "9 min read",
      category: "Tutorials",
      image: "/placeholder.svg"
    }
  ];

  const trendingTopics = [
    { name: "Blockchain IP", count: 45 },
    { name: "AI Valuation", count: 38 },
    { name: "NFT Rights", count: 32 },
    { name: "Copyright Laws", count: 28 },
    { name: "Global Registration", count: 25 }
  ];

  const handleArticleClick = (articleId: number) => {
    navigate(`/blog/${articleId}`);
  };

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                IGL Nexus <span className="text-blue-200">Blog</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
                Stay ahead with the latest insights on intellectual property, market trends, and creative innovation
              </p>
              
              {/* Search Bar */}
              <div className="max-w-2xl mx-auto relative">
                <Search className="absolute left-4 top-3 h-5 w-5 text-gray-400" />
                <Input
                  placeholder="Search articles, topics, or authors..."
                  className="pl-12 pr-4 py-3 text-lg bg-white/10 backdrop-blur-sm border-white/20 text-white placeholder-blue-200"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Category Filter */}
              <div className="mb-8">
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      onClick={() => setSelectedCategory(category)}
                      className="rounded-full"
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Featured Article */}
              <Card className="mb-8 overflow-hidden border-2 border-blue-200 shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
                <div className="relative">
                  <img 
                    src={featuredArticle.image} 
                    alt={featuredArticle.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-red-500 text-white">Featured</Badge>
                  </div>
                  {featuredArticle.trending && (
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-orange-500 text-white">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        Trending
                      </Badge>
                    </div>
                  )}
                </div>
                
                <CardContent className="p-6" onClick={() => handleArticleClick(featuredArticle.id)}>
                  <Badge variant="secondary" className="mb-3">{featuredArticle.category}</Badge>
                  
                  <h2 className="text-2xl font-bold mb-3 hover:text-blue-600 transition-colors">
                    {featuredArticle.title}
                  </h2>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {featuredArticle.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={featuredArticle.authorImage} />
                        <AvatarFallback>{featuredArticle.author.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{featuredArticle.author}</p>
                        <div className="flex items-center text-sm text-gray-500 space-x-4">
                          <span className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {featuredArticle.date}
                          </span>
                          <span className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {featuredArticle.readTime}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <Button variant="ghost" className="text-blue-600 hover:text-blue-700">
                      Read More <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Article Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {articles.map((article) => (
                  <Card 
                    key={article.id} 
                    className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
                    onClick={() => handleArticleClick(article.id)}
                  >
                    <div className="relative">
                      <img 
                        src={article.image} 
                        alt={article.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-3 right-3">
                        <Button size="sm" variant="ghost" className="bg-white/80 hover:bg-white">
                          <Bookmark className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <CardContent className="p-5">
                      <Badge variant="outline" className="mb-2">{article.category}</Badge>
                      
                      <h3 className="text-lg font-bold mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                        {article.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-4 text-sm line-clamp-3">
                        {article.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Avatar className="w-8 h-8">
                            <AvatarImage src={article.authorImage} />
                            <AvatarFallback>{article.author.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-medium">{article.author}</p>
                            <p className="text-xs text-gray-500">{article.readTime}</p>
                          </div>
                        </div>
                        
                        <span className="text-xs text-gray-500">{article.date}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Load More Button */}
              <div className="text-center mt-8">
                <Button variant="outline" size="lg">
                  Load More Articles
                </Button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Newsletter Signup */}
              <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-center">Stay Updated</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4 text-center">
                    Get the latest IP insights delivered to your inbox
                  </p>
                  <div className="space-y-3">
                    <Input placeholder="Your email address" />
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600">
                      Subscribe
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Trending Topics */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2" />
                    Trending Topics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {trendingTopics.map((topic) => (
                      <div key={topic.name} className="flex items-center justify-between">
                        <span className="text-sm font-medium">{topic.name}</span>
                        <Badge variant="secondary">{topic.count}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Popular Authors */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Star className="w-5 h-5 mr-2" />
                    Popular Authors
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {['Dr. Sarah Chen', 'Michael Rodriguez', 'Emma Thompson'].map((author) => (
                      <div key={author} className="flex items-center space-x-3">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src="/placeholder.svg" />
                          <AvatarFallback>{author.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-sm">{author}</p>
                          <p className="text-xs text-gray-500">IP Expert</p>
                        </div>
                        <Button size="sm" variant="outline" className="ml-auto">
                          Follow
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Comments */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Discussions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="text-sm">
                      <p className="font-medium">Great insights on blockchain IP!</p>
                      <p className="text-gray-500">on "The Future of IP Protection"</p>
                    </div>
                    <div className="text-sm">
                      <p className="font-medium">Very helpful tutorial</p>
                      <p className="text-gray-500">on "Global IP Registration"</p>
                    </div>
                    <div className="text-sm">
                      <p className="font-medium">Looking forward to more updates</p>
                      <p className="text-gray-500">on "New EU Copyright Laws"</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Blog;
