
import React, { useState } from 'react';
import { Search, Filter, Bookmark, Heart, MessageCircle, Calendar, Clock, User, TrendingUp, Edit, Eye, Share2, ThumbsUp } from 'lucide-react';
import { Navigation } from "@/components/Navigation";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', label: 'All Posts', count: 156 },
    { id: 'ip-rights', label: 'IP Rights', count: 45 },
    { id: 'digital-assets', label: 'Digital Assets', count: 32 },
    { id: 'legal', label: 'Legal Updates', count: 28 },
    { id: 'technology', label: 'Technology', count: 51 }
  ];

  const featuredPost = {
    id: 1,
    title: "The Future of Intellectual Property in the Digital Age",
    excerpt: "Exploring how blockchain, AI, and emerging technologies are reshaping IP protection and monetization strategies for creators worldwide.",
    author: "Sarah Chen",
    authorAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100",
    authorBio: "Senior IP Attorney & Digital Rights Expert",
    publishDate: "January 20, 2024",
    readTime: "8 min read",
    tags: ["IP Rights", "Digital Assets", "Technology"],
    likes: 156,
    comments: 24,
    bookmarks: 89,
    views: 2847,
    thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800",
    featured: true
  };

  const blogPosts = [
    {
      id: 2,
      title: "Understanding NFTs and Digital Ownership",
      excerpt: "A comprehensive guide to non-fungible tokens and their impact on digital ownership and creator monetization.",
      author: "David Kim",
      authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
      publishDate: "January 18, 2024",
      readTime: "6 min read",
      tags: ["NFTs", "Digital Assets"],
      likes: 89,
      comments: 15,
      bookmarks: 45,
      views: 1523,
      thumbnail: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400"
    },
    {
      id: 3,
      title: "Copyright in the Age of AI",
      excerpt: "Exploring the legal implications of AI-generated content and how copyright law is adapting to new technologies.",
      author: "Lisa Park",
      authorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
      publishDate: "January 15, 2024",
      readTime: "10 min read",
      tags: ["Copyright", "AI", "Legal"],
      likes: 124,
      comments: 31,
      bookmarks: 67,
      views: 2156,
      thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400"
    },
    {
      id: 4,
      title: "Building Your Creative IP Portfolio",
      excerpt: "Essential strategies for creators to build, protect, and monetize their intellectual property assets.",
      author: "Michael Rodriguez",
      authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
      publishDate: "January 12, 2024",
      readTime: "7 min read",
      tags: ["IP Strategy", "Portfolio"],
      likes: 76,
      comments: 19,
      bookmarks: 38,
      views: 987,
      thumbnail: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400"
    },
    {
      id: 5,
      title: "Global IP Market Trends 2024",
      excerpt: "Analysis of emerging trends in intellectual property markets worldwide and their impact on creators.",
      author: "Emma Thompson",
      authorAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100",
      publishDate: "January 10, 2024",
      readTime: "12 min read",
      tags: ["Market Analysis", "Trends"],
      likes: 203,
      comments: 45,
      bookmarks: 112,
      views: 3456,
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400"
    },
    {
      id: 6,
      title: "Blockchain for IP Protection",
      excerpt: "How blockchain technology is revolutionizing intellectual property protection and verification processes.",
      author: "James Wilson",
      authorAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100",
      publishDate: "January 8, 2024",
      readTime: "9 min read",
      tags: ["Blockchain", "Protection"],
      likes: 145,
      comments: 28,
      bookmarks: 89,
      views: 1876,
      thumbnail: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400"
    }
  ];

  const trendingTopics = [
    { tag: "AI Copyright", posts: 23, growth: "+15%" },
    { tag: "NFT Licensing", posts: 18, growth: "+8%" },
    { tag: "Digital Rights", posts: 34, growth: "+22%" },
    { tag: "IP Valuation", posts: 15, growth: "+12%" },
    { tag: "Blockchain IP", posts: 27, growth: "+18%" }
  ];

  const authorSpotlight = {
    name: "Dr. Sarah Chen",
    title: "Senior IP Attorney & Digital Rights Expert",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200",
    bio: "15+ years experience in IP law with focus on digital assets and emerging technologies.",
    articles: 23,
    followers: 12500,
    expertise: ["IP Law", "Digital Assets", "Blockchain", "AI Ethics"]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Navigation />
      
      {/* Modern Hero Section */}
      <div className="relative bg-gradient-to-r from-purple-900 via-blue-900 to-indigo-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Ccircle cx="3" cy="3" r="1"/%3E%3C/g%3E%3C/svg%3E')]"></div>
        <div className="relative container mx-auto px-4 py-24">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
              IGL Nexus Insights
            </h1>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Expert insights, industry trends, and actionable strategies for intellectual property management in the digital age
            </p>
            
            {/* Enhanced Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 group-hover:text-blue-400 transition-colors" />
                <Input
                  placeholder="Search for insights, trends, or topics..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 py-4 text-lg bg-white/10 backdrop-blur-sm border-white/20 text-white placeholder-gray-300 focus:bg-white/20 transition-all"
                />
                <Button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 hover:bg-blue-700">
                  Search
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-12 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-200">500+</div>
                <div className="text-sm text-gray-300">Expert Articles</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-200">50K+</div>
                <div className="text-sm text-gray-300">Monthly Readers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-indigo-200">25+</div>
                <div className="text-sm text-gray-300">Industry Experts</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col xl:flex-row gap-12">
          {/* Main Content */}
          <div className="flex-1">
            {/* Featured Article Section */}
            <section className="mb-16">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold text-gray-900">Featured Article</h2>
                <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2">
                  Editor's Choice
                </Badge>
              </div>
              
              <Card className="overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 border-0 bg-gradient-to-br from-white to-gray-50">
                <div className="lg:flex">
                  <div className="lg:w-1/2 relative group">
                    <img 
                      src={featuredPost.thumbnail} 
                      alt={featuredPost.title}
                      className="w-full h-80 lg:h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex flex-wrap gap-2">
                        {featuredPost.tags.map((tag) => (
                          <Badge key={tag} className="bg-white/90 text-gray-900 hover:bg-white transition-colors">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="lg:w-1/2 p-8">
                    <Link to={`/blog/${featuredPost.id}`}>
                      <h3 className="text-3xl font-bold text-gray-900 mb-4 hover:text-blue-600 transition-colors leading-tight">
                        {featuredPost.title}
                      </h3>
                    </Link>
                    <p className="text-gray-600 mb-6 text-lg leading-relaxed">{featuredPost.excerpt}</p>
                    
                    {/* Author Info */}
                    <div className="flex items-center mb-6">
                      <Avatar className="h-14 w-14 ring-2 ring-blue-200">
                        <AvatarImage src={featuredPost.authorAvatar} />
                        <AvatarFallback>{featuredPost.author[0]}</AvatarFallback>
                      </Avatar>
                      <div className="ml-4">
                        <p className="font-semibold text-gray-900 text-lg">{featuredPost.author}</p>
                        <p className="text-gray-600">{featuredPost.authorBio}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                          <span className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {featuredPost.publishDate}
                          </span>
                          <span className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {featuredPost.readTime}
                          </span>
                          <span className="flex items-center">
                            <Eye className="h-4 w-4 mr-1" />
                            {featuredPost.views.toLocaleString()} views
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Engagement Stats */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-6">
                        <span className="flex items-center text-red-500">
                          <Heart className="h-5 w-5 mr-2 fill-current" />
                          {featuredPost.likes}
                        </span>
                        <span className="flex items-center text-blue-500">
                          <MessageCircle className="h-5 w-5 mr-2" />
                          {featuredPost.comments}
                        </span>
                        <span className="flex items-center text-purple-500">
                          <Bookmark className="h-5 w-5 mr-2" />
                          {featuredPost.bookmarks}
                        </span>
                      </div>
                      <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share
                      </Button>
                    </div>
                    
                    <Link to={`/blog/${featuredPost.id}`}>
                      <Button size="lg" className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                        Read Full Article
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            </section>

            {/* Category Filter */}
            <section className="mb-12">
              <div className="flex flex-wrap gap-3">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-6 py-3 rounded-full text-sm font-medium transition-all transform hover:scale-105 ${
                      selectedCategory === category.id
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                        : 'bg-white text-gray-600 hover:bg-gray-100 shadow-md border border-gray-200'
                    }`}
                  >
                    {category.label} ({category.count})
                  </button>
                ))}
              </div>
            </section>

            {/* Latest Articles Grid */}
            <section>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Latest Insights</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {blogPosts.map((post) => (
                  <Card key={post.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-0 bg-white">
                    <div className="relative">
                      <img 
                        src={post.thumbnail} 
                        alt={post.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <div className="absolute top-3 right-3 flex gap-2">
                        <Button size="sm" variant="secondary" className="h-8 w-8 p-0 bg-white/90 hover:bg-white">
                          <Heart className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="secondary" className="h-8 w-8 p-0 bg-white/90 hover:bg-white">
                          <Bookmark className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <div className="flex flex-wrap gap-2 mb-3">
                        {post.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs bg-blue-50 text-blue-700 hover:bg-blue-100">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      
                      <Link to={`/blog/${post.id}`}>
                        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                      </Link>
                      
                      <p className="text-gray-600 mb-4 line-clamp-2">{post.excerpt}</p>
                      
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={post.authorAvatar} />
                            <AvatarFallback>{post.author[0]}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-gray-900 text-sm">{post.author}</p>
                            <p className="text-xs text-gray-500">{post.publishDate}</p>
                          </div>
                        </div>
                        <div className="text-sm text-gray-500">
                          {post.readTime}
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span className="flex items-center">
                            <ThumbsUp className="h-4 w-4 mr-1" />
                            {post.likes}
                          </span>
                          <span className="flex items-center">
                            <MessageCircle className="h-4 w-4 mr-1" />
                            {post.comments}
                          </span>
                          <span className="flex items-center">
                            <Eye className="h-4 w-4 mr-1" />
                            {post.views}
                          </span>
                        </div>
                        <Link to={`/blog/${post.id}`}>
                          <Button variant="outline" size="sm" className="hover:bg-blue-50 hover:border-blue-300">
                            Read More
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Load More */}
              <div className="text-center mt-12">
                <Button size="lg" variant="outline" className="px-8 py-4 text-lg hover:bg-blue-50 hover:border-blue-300">
                  Load More Articles
                </Button>
              </div>
            </section>
          </div>

          {/* Enhanced Sidebar */}
          <div className="xl:w-80 space-y-8">
            {/* Author Spotlight */}
            <Card className="overflow-hidden border-0 bg-gradient-to-br from-purple-50 to-blue-50">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-4 text-gray-900">Author Spotlight</h3>
                <div className="text-center">
                  <Avatar className="h-20 w-20 mx-auto mb-4 ring-4 ring-purple-200">
                    <AvatarImage src={authorSpotlight.avatar} />
                    <AvatarFallback>{authorSpotlight.name[0]}</AvatarFallback>
                  </Avatar>
                  <h4 className="font-bold text-lg text-gray-900">{authorSpotlight.name}</h4>
                  <p className="text-sm text-gray-600 mb-3">{authorSpotlight.title}</p>
                  <p className="text-sm text-gray-700 mb-4">{authorSpotlight.bio}</p>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-xl font-bold text-purple-600">{authorSpotlight.articles}</div>
                      <div className="text-xs text-gray-600">Articles</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-bold text-blue-600">{authorSpotlight.followers.toLocaleString()}</div>
                      <div className="text-xs text-gray-600">Followers</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {authorSpotlight.expertise.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600">
                    Follow Author
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Trending Topics */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2 text-orange-500" />
                  Trending Topics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {trendingTopics.map((topic, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg hover:from-blue-50 hover:to-purple-50 transition-all cursor-pointer group">
                      <div>
                        <span className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">#{topic.tag}</span>
                        <div className="text-xs text-gray-600">{topic.posts} posts</div>
                      </div>
                      <Badge className="bg-green-100 text-green-700 border-green-200">
                        {topic.growth}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Newsletter Signup */}
            <Card className="border-0 bg-gradient-to-br from-blue-600 to-purple-700 text-white overflow-hidden">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Ccircle cx="3" cy="3" r="1"/%3E%3C/g%3E%3C/svg%3E')]"></div>
              <CardContent className="relative p-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Edit className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Stay Updated</h3>
                  <p className="text-blue-100 mb-6">
                    Get the latest IP insights and trends delivered to your inbox weekly.
                  </p>
                  <div className="space-y-3">
                    <Input placeholder="Enter your email" className="bg-white/10 border-white/20 text-white placeholder-white/70" />
                    <Button className="w-full bg-white text-blue-600 hover:bg-gray-100">
                      Subscribe to Newsletter
                    </Button>
                  </div>
                  <p className="text-xs text-blue-200 mt-3">
                    Join 50,000+ IP professionals getting our insights
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Become a Writer CTA */}
            <Card className="border-0 bg-gradient-to-br from-purple-600 to-pink-600 text-white">
              <CardContent className="p-6 text-center">
                <Edit className="h-12 w-12 mx-auto mb-4 text-purple-200" />
                <h3 className="text-xl font-bold mb-3">Become a Writer</h3>
                <p className="text-purple-100 mb-4">
                  Share your expertise with the IGL Nexus community and help shape the future of IP.
                </p>
                <Button variant="secondary" className="w-full bg-white text-purple-600 hover:bg-gray-100">
                  Apply to Write
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
