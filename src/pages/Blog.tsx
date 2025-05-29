
import React, { useState } from 'react';
import { Search, Filter, Bookmark, Heart, MessageCircle, Calendar, Clock, User, TrendingUp, Edit } from 'lucide-react';
import { Navigation } from "@/components/Navigation";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';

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
    authorAvatar: "/placeholder.svg",
    publishDate: "January 20, 2024",
    readTime: "8 min read",
    tags: ["IP Rights", "Digital Assets", "Technology"],
    likes: 156,
    comments: 24,
    bookmarks: 89,
    thumbnail: "/placeholder.svg",
    featured: true
  };

  const blogPosts = [
    {
      id: 2,
      title: "Understanding NFTs and Digital Ownership",
      excerpt: "A comprehensive guide to non-fungible tokens and their impact on digital ownership and creator monetization.",
      author: "David Kim",
      authorAvatar: "/placeholder.svg",
      publishDate: "January 18, 2024",
      readTime: "6 min read",
      tags: ["NFTs", "Digital Assets"],
      likes: 89,
      comments: 15,
      bookmarks: 45,
      thumbnail: "/placeholder.svg"
    },
    {
      id: 3,
      title: "Copyright in the Age of AI",
      excerpt: "Exploring the legal implications of AI-generated content and how copyright law is adapting to new technologies.",
      author: "Lisa Park",
      authorAvatar: "/placeholder.svg",
      publishDate: "January 15, 2024",
      readTime: "10 min read",
      tags: ["Copyright", "AI", "Legal"],
      likes: 124,
      comments: 31,
      bookmarks: 67,
      thumbnail: "/placeholder.svg"
    },
    {
      id: 4,
      title: "Building Your Creative IP Portfolio",
      excerpt: "Essential strategies for creators to build, protect, and monetize their intellectual property assets.",
      author: "Michael Rodriguez",
      authorAvatar: "/placeholder.svg",
      publishDate: "January 12, 2024",
      readTime: "7 min read",
      tags: ["IP Strategy", "Portfolio"],
      likes: 76,
      comments: 19,
      bookmarks: 38,
      thumbnail: "/placeholder.svg"
    }
  ];

  const trendingTopics = [
    { tag: "AI Copyright", posts: 23 },
    { tag: "NFT Licensing", posts: 18 },
    { tag: "Digital Rights", posts: 34 },
    { tag: "IP Valuation", posts: 15 },
    { tag: "Blockchain IP", posts: 27 }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">IGL Nexus Blog</h1>
            <p className="text-xl text-blue-100 mb-8">
              Insights, trends, and expert perspectives on intellectual property, digital assets, and creative industries
            </p>
            
            {/* Search Bar */}
            <div className="max-w-md mx-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 py-3 text-gray-900"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1">
            {/* Featured Article */}
            <Card className="mb-8 overflow-hidden">
              <div className="md:flex">
                <div className="md:w-1/3">
                  <img 
                    src={featuredPost.thumbnail} 
                    alt={featuredPost.title}
                    className="w-full h-48 md:h-full object-cover"
                  />
                </div>
                <div className="md:w-2/3 p-6">
                  <Badge className="mb-3">Featured</Badge>
                  <Link to={`/blog/${featuredPost.id}`}>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4 hover:text-blue-600 transition-colors">
                      {featuredPost.title}
                    </h2>
                  </Link>
                  <p className="text-gray-600 mb-4">{featuredPost.excerpt}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <img 
                        src={featuredPost.authorAvatar} 
                        alt={featuredPost.author}
                        className="w-10 h-10 rounded-full"
                      />
                      <div>
                        <p className="font-semibold text-gray-900">{featuredPost.author}</p>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Calendar className="h-4 w-4" />
                          <span>{featuredPost.publishDate}</span>
                          <Clock className="h-4 w-4 ml-2" />
                          <span>{featuredPost.readTime}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <span className="flex items-center text-sm text-gray-600">
                        <Heart className="h-4 w-4 mr-1" />
                        {featuredPost.likes}
                      </span>
                      <span className="flex items-center text-sm text-gray-600">
                        <MessageCircle className="h-4 w-4 mr-1" />
                        {featuredPost.comments}
                      </span>
                      <span className="flex items-center text-sm text-gray-600">
                        <Bookmark className="h-4 w-4 mr-1" />
                        {featuredPost.bookmarks}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {category.label} ({category.count})
                </button>
              ))}
            </div>

            {/* Blog Posts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {blogPosts.map((post) => (
                <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <img 
                    src={post.thumbnail} 
                    alt={post.title}
                    className="w-full h-48 object-cover"
                  />
                  <CardContent className="p-6">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {post.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    
                    <Link to={`/blog/${post.id}`}>
                      <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition-colors">
                        {post.title}
                      </h3>
                    </Link>
                    
                    <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <img 
                          src={post.authorAvatar} 
                          alt={post.author}
                          className="w-8 h-8 rounded-full"
                        />
                        <div>
                          <p className="font-medium text-gray-900 text-sm">{post.author}</p>
                          <p className="text-xs text-gray-600">{post.publishDate}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3 text-sm text-gray-600">
                        <span className="flex items-center">
                          <Heart className="h-4 w-4 mr-1" />
                          {post.likes}
                        </span>
                        <span className="flex items-center">
                          <MessageCircle className="h-4 w-4 mr-1" />
                          {post.comments}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-12">
              <Button variant="outline" size="lg">
                Load More Articles
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-80 space-y-8">
            {/* Become a Writer CTA */}
            <Card className="bg-gradient-to-br from-blue-600 to-purple-700 text-white">
              <CardContent className="p-6 text-center">
                <Edit className="h-12 w-12 mx-auto mb-4 text-blue-200" />
                <h3 className="text-xl font-bold mb-3">Become a Writer</h3>
                <p className="text-blue-100 mb-4">
                  Share your expertise with the IGL Nexus community and help shape the future of IP.
                </p>
                <Button variant="secondary" className="w-full">
                  Apply to Write
                </Button>
              </CardContent>
            </Card>

            {/* Trending Topics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2" />
                  Trending Topics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {trendingTopics.map((topic, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                      <span className="font-medium text-gray-900">#{topic.tag}</span>
                      <Badge variant="secondary">{topic.posts} posts</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Newsletter Signup */}
            <Card>
              <CardHeader>
                <CardTitle>Stay Updated</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Get the latest insights on IP trends and digital asset management.
                </p>
                <div className="space-y-3">
                  <Input placeholder="Enter your email" />
                  <Button className="w-full">Subscribe to Newsletter</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
