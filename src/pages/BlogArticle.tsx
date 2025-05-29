
import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  User, 
  Heart, 
  Bookmark, 
  Share2, 
  MessageCircle,
  ThumbsUp,
  ThumbsDown,
  Send
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Link } from 'react-router-dom';

const BlogArticle = () => {
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [comment, setComment] = useState('');

  const article = {
    title: "The Future of Intellectual Property in the Digital Age",
    author: "Sarah Chen",
    authorAvatar: "/placeholder.svg",
    publishDate: "January 20, 2024",
    readTime: "8 min read",
    tags: ["IP Rights", "Digital Assets", "Technology", "Legal"],
    likes: 156,
    comments: 24,
    bookmarks: 89,
    content: `
      The landscape of intellectual property (IP) has undergone a dramatic transformation in recent years, driven by rapid technological advancement and the proliferation of digital platforms. As we navigate this new era, creators, businesses, and legal professionals must adapt to evolving challenges and opportunities.

      ## The Digital Revolution and IP

      The digital age has fundamentally altered how we create, distribute, and protect intellectual property. Traditional boundaries between different types of IP have blurred, with digital assets often incorporating elements of copyright, trademark, and patent law simultaneously.

      ### Key Challenges in Digital IP

      1. **Global Accessibility**: Digital content can be accessed worldwide instantly, creating jurisdictional challenges
      2. **Ease of Reproduction**: Digital assets can be copied with perfect fidelity
      3. **Attribution Difficulties**: Tracking original creators becomes complex in viral digital environments
      4. **Platform Dependencies**: Creators rely on third-party platforms that may change terms unexpectedly

      ## Emerging Technologies and IP Protection

      Blockchain technology and NFTs have introduced new mechanisms for establishing provenance and ownership of digital assets. While controversial, these technologies offer novel approaches to IP protection and monetization.

      ### Smart Contracts and Automated Licensing

      Smart contracts enable automated licensing agreements, ensuring creators receive compensation when their work is used. This technology promises to streamline licensing processes and reduce administrative overhead.

      ## Best Practices for Digital IP Management

      To thrive in this evolving landscape, creators and businesses should:

      - **Document Creation Processes**: Maintain detailed records of creative workflows
      - **Use Technology Solutions**: Leverage digital watermarking and blockchain for protection
      - **Stay Informed**: Keep up with changing regulations and platform policies
      - **Build Relationships**: Network with other creators and legal professionals

      ## Conclusion

      The future of intellectual property in the digital age requires a balance between protection and accessibility. As technology continues to evolve, so too must our approaches to IP management and protection.
    `
  };

  const comments = [
    {
      id: 1,
      author: "Alex Johnson",
      avatar: "/placeholder.svg",
      content: "Excellent article! The points about blockchain and IP protection are particularly insightful.",
      timestamp: "2 hours ago",
      likes: 12,
      replies: []
    },
    {
      id: 2,
      author: "Maria Garcia",
      avatar: "/placeholder.svg",
      content: "I'd love to see more discussion about international IP law harmonization.",
      timestamp: "4 hours ago",
      likes: 8,
      replies: [
        {
          id: 3,
          author: "Tom Wilson",
          avatar: "/placeholder.svg",
          content: "That's a great point, Maria. The WIPO treaties are a step in the right direction.",
          timestamp: "3 hours ago",
          likes: 5
        }
      ]
    }
  ];

  const relatedArticles = [
    {
      title: "Understanding NFTs and Digital Ownership",
      excerpt: "A comprehensive guide to non-fungible tokens and their impact on digital ownership.",
      author: "David Kim",
      readTime: "6 min read",
      thumbnail: "/placeholder.svg"
    },
    {
      title: "Copyright in the Age of AI",
      excerpt: "Exploring the legal implications of AI-generated content and copyright law.",
      author: "Lisa Park",
      readTime: "10 min read",
      thumbnail: "/placeholder.svg"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-4">
            <Link to="/blog">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Blog
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Article Header */}
          <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">{article.title}</h1>
            
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <img 
                  src={article.authorAvatar} 
                  alt={article.author}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="font-semibold text-gray-900">{article.author}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {article.publishDate}
                    </span>
                    <span className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {article.readTime}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Button
                  variant={liked ? "default" : "outline"}
                  size="sm"
                  onClick={() => setLiked(!liked)}
                >
                  <Heart className={`h-4 w-4 mr-2 ${liked ? 'fill-current' : ''}`} />
                  {article.likes}
                </Button>
                <Button
                  variant={bookmarked ? "default" : "outline"}
                  size="sm"
                  onClick={() => setBookmarked(!bookmarked)}
                >
                  <Bookmark className={`h-4 w-4 mr-2 ${bookmarked ? 'fill-current' : ''}`} />
                  Save
                </Button>
                <Button variant="outline" size="sm">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {article.tags.map((tag) => (
                <Badge key={tag} variant="secondary">{tag}</Badge>
              ))}
            </div>
          </div>

          {/* Article Content */}
          <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
            <div className="prose prose-lg max-w-none">
              {article.content.split('\n\n').map((paragraph, index) => {
                if (paragraph.startsWith('##')) {
                  return (
                    <h2 key={index} className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                      {paragraph.replace('## ', '')}
                    </h2>
                  );
                } else if (paragraph.startsWith('###')) {
                  return (
                    <h3 key={index} className="text-xl font-semibold text-gray-800 mt-6 mb-3">
                      {paragraph.replace('### ', '')}
                    </h3>
                  );
                } else if (paragraph.includes('1. ') || paragraph.includes('- ')) {
                  const items = paragraph.split('\n').filter(item => item.trim());
                  return (
                    <ul key={index} className="list-disc list-inside space-y-2 mb-6">
                      {items.map((item, itemIndex) => (
                        <li key={itemIndex} className="text-gray-700">
                          {item.replace(/^\d+\.\s*/, '').replace(/^-\s*/, '')}
                        </li>
                      ))}
                    </ul>
                  );
                } else {
                  return (
                    <p key={index} className="text-gray-700 leading-relaxed mb-6">
                      {paragraph}
                    </p>
                  );
                }
              })}
            </div>
          </div>

          {/* Comments Section */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Comments ({article.comments})
              </h3>
              
              {/* Add Comment */}
              <div className="mb-8 p-4 bg-gray-50 rounded-lg">
                <Textarea
                  placeholder="Share your thoughts..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="mb-4"
                />
                <Button>
                  <Send className="h-4 w-4 mr-2" />
                  Post Comment
                </Button>
              </div>

              {/* Comments List */}
              <div className="space-y-6">
                {comments.map((comment) => (
                  <div key={comment.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                    <div className="flex items-start space-x-4">
                      <img 
                        src={comment.avatar} 
                        alt={comment.author}
                        className="w-10 h-10 rounded-full"
                      />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="font-semibold text-gray-900">{comment.author}</span>
                          <span className="text-sm text-gray-500">{comment.timestamp}</span>
                        </div>
                        <p className="text-gray-700 mb-3">{comment.content}</p>
                        <div className="flex items-center space-x-4">
                          <Button variant="ghost" size="sm">
                            <ThumbsUp className="h-4 w-4 mr-1" />
                            {comment.likes}
                          </Button>
                          <Button variant="ghost" size="sm">
                            <MessageCircle className="h-4 w-4 mr-1" />
                            Reply
                          </Button>
                        </div>
                        
                        {/* Replies */}
                        {comment.replies && comment.replies.length > 0 && (
                          <div className="ml-8 mt-4 space-y-4">
                            {comment.replies.map((reply) => (
                              <div key={reply.id} className="flex items-start space-x-3">
                                <img 
                                  src={reply.avatar} 
                                  alt={reply.author}
                                  className="w-8 h-8 rounded-full"
                                />
                                <div>
                                  <div className="flex items-center space-x-2 mb-1">
                                    <span className="font-medium text-gray-900">{reply.author}</span>
                                    <span className="text-sm text-gray-500">{reply.timestamp}</span>
                                  </div>
                                  <p className="text-gray-700 text-sm">{reply.content}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Related Articles */}
          <Card>
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Related Articles</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedArticles.map((article, index) => (
                  <div key={index} className="flex space-x-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                    <img 
                      src={article.thumbnail} 
                      alt={article.title}
                      className="w-20 h-20 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-2">{article.title}</h4>
                      <p className="text-sm text-gray-600 mb-2">{article.excerpt}</p>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <span>{article.author}</span>
                        <span>•</span>
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default BlogArticle;
