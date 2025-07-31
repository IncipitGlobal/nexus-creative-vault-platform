import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Heart, 
  Eye, 
  Star, 
  TrendingUp, 
  Zap,
  Award,
  ChevronLeft,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface RelatedAsset {
  id: string;
  title: string;
  creator: string;
  price: number;
  priceDisplay: string;
  category: string;
  thumbnail: string;
  rating: number;
  views: number;
  likes: number;
  aiScore: number;
  trending?: boolean;
  featured?: boolean;
  similarityScore: number;
  reasonForSuggestion: string;
}

interface RelatedIPAssetsProps {
  currentIPId: string;
  currentCategory: string;
  currentTags: string[];
}

const RelatedIPAssets: React.FC<RelatedIPAssetsProps> = ({ 
  currentIPId, 
  currentCategory, 
  currentTags 
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Mock related assets - in real app, this would come from API based on AI recommendations
  const relatedAssets: RelatedAsset[] = [
    {
      id: "7",
      title: "Cyberpunk City Landscapes",
      creator: "DigitalVisions",
      price: 2800,
      priceDisplay: "$2,800",
      category: "Digital Art",
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400",
      rating: 4.7,
      views: 1800,
      likes: 145,
      aiScore: 89,
      trending: true,
      similarityScore: 95,
      reasonForSuggestion: "Similar cyberpunk aesthetic and neon color palette"
    },
    {
      id: "8",
      title: "Futuristic UI Components",
      creator: "TechArt Studio",
      price: 1500,
      priceDisplay: "$1,500",
      category: "Design",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400",
      rating: 4.8,
      views: 2200,
      likes: 189,
      aiScore: 91,
      featured: true,
      similarityScore: 88,
      reasonForSuggestion: "Complementary futuristic design elements"
    },
    {
      id: "9",
      title: "Synthwave Music Pack",
      creator: "RetroWave Pro",
      price: 800,
      priceDisplay: "$800",
      category: "Music",
      thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400",
      rating: 4.6,
      views: 980,
      likes: 76,
      aiScore: 85,
      similarityScore: 82,
      reasonForSuggestion: "Perfect audio complement for cyberpunk visuals"
    },
    {
      id: "10",
      title: "Neon Light Effects Pack",
      creator: "VFX Masters",
      price: 1200,
      priceDisplay: "$1,200",
      category: "Animation",
      thumbnail: "https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=400",
      rating: 4.9,
      views: 1650,
      likes: 203,
      aiScore: 93,
      trending: true,
      similarityScore: 90,
      reasonForSuggestion: "Matching neon lighting and effects style"
    },
    {
      id: "11",
      title: "Abstract Tech Patterns",
      creator: "GeometricArt",
      price: 950,
      priceDisplay: "$950",
      category: "Digital Art",
      thumbnail: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400",
      rating: 4.5,
      views: 1400,
      likes: 112,
      aiScore: 87,
      similarityScore: 85,
      reasonForSuggestion: "Similar abstract and technological themes"
    },
    {
      id: "12",
      title: "Gaming Asset Collection",
      creator: "GameDevAssets",
      price: 3500,
      priceDisplay: "$3,500",
      category: "Gaming",
      thumbnail: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400",
      rating: 4.7,
      views: 1950,
      likes: 167,
      aiScore: 88,
      featured: true,
      similarityScore: 83,
      reasonForSuggestion: "Ideal for gaming applications like your project"
    }
  ];

  const itemsPerSlide = 2;
  const totalSlides = Math.ceil(relatedAssets.length / itemsPerSlide);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const getCurrentSlideAssets = () => {
    const start = currentSlide * itemsPerSlide;
    return relatedAssets.slice(start, start + itemsPerSlide);
  };

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center">
            <Sparkles className="h-5 w-5 mr-2 text-purple-600" />
            You Might Be Interested In
          </div>
          <Badge className="bg-purple-100 text-purple-800">
            AI Curated
          </Badge>
        </CardTitle>
        <p className="text-sm text-gray-600">
          Assets recommended based on your interests and this IP's characteristics
        </p>
      </CardHeader>
      <CardContent>
        <div className="relative">
          {/* Carousel Navigation */}
          <div className="flex items-center justify-between mb-4">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={prevSlide}
              disabled={currentSlide === 0}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            
            <span className="text-sm text-gray-500">
              {currentSlide + 1} of {totalSlides}
            </span>
            
            <Button 
              variant="outline" 
              size="sm" 
              onClick={nextSlide}
              disabled={currentSlide === totalSlides - 1}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Assets Grid */}
          <div className="space-y-4">
            {getCurrentSlideAssets().map((asset) => (
              <Card key={asset.id} className="group hover:shadow-lg transition-all duration-300">
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    {/* Asset Image */}
                    <div className="relative">
                      <img 
                        src={asset.thumbnail} 
                        alt={asset.title}
                        className="w-24 h-20 object-cover rounded-lg"
                      />
                      <div className="absolute top-1 left-1">
                        <Badge className="bg-gradient-to-r from-purple-500 to-blue-500 text-xs">
                          <Zap className="h-2 w-2 mr-1" />
                          {asset.aiScore}
                        </Badge>
                      </div>
                      {asset.trending && (
                        <div className="absolute top-1 right-1">
                          <Badge className="bg-orange-500 text-xs">
                            <TrendingUp className="h-2 w-2" />
                          </Badge>
                        </div>
                      )}
                      {asset.featured && (
                        <div className="absolute bottom-1 right-1">
                          <Badge className="bg-green-500 text-xs">
                            <Award className="h-2 w-2" />
                          </Badge>
                        </div>
                      )}
                    </div>

                    {/* Asset Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1 min-w-0">
                          <Link to={`/ip/${asset.id}`}>
                            <h4 className="font-medium text-sm group-hover:text-purple-600 transition-colors line-clamp-1">
                              {asset.title}
                            </h4>
                          </Link>
                          <p className="text-xs text-gray-500">by {asset.creator}</p>
                        </div>
                        <div className="text-right ml-2">
                          <div className="font-bold text-green-600 text-sm">{asset.priceDisplay}</div>
                        </div>
                      </div>

                      {/* Why Recommended */}
                      <div className="bg-blue-50 p-2 rounded text-xs mb-2">
                        <span className="text-blue-600 font-medium">Why recommended:</span>
                        <br />
                        <span className="text-blue-700">{asset.reasonForSuggestion}</span>
                      </div>

                      {/* Stats and Actions */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3 text-xs text-gray-500">
                          <Badge variant="secondary" className="text-xs">{asset.category}</Badge>
                          <div className="flex items-center">
                            <Star className="h-3 w-3 text-yellow-400 mr-1" />
                            {asset.rating}
                          </div>
                          <div className="flex items-center">
                            <Eye className="h-3 w-3 mr-1" />
                            {asset.views}
                          </div>
                        </div>
                        
                        <div className="flex gap-1">
                          <Button size="sm" variant="outline" className="h-6 w-6 p-0">
                            <Heart className="h-3 w-3" />
                          </Button>
                          <Link to={`/ip/${asset.id}`}>
                            <Button size="sm" className="h-6 text-xs px-2">
                              View
                            </Button>
                          </Link>
                        </div>
                      </div>

                      {/* Similarity Score */}
                      <div className="mt-2 flex items-center">
                        <span className="text-xs text-gray-500 mr-2">Match:</span>
                        <div className="flex-1 bg-gray-200 rounded-full h-1">
                          <div 
                            className="bg-purple-500 h-1 rounded-full" 
                            style={{ width: `${asset.similarityScore}%` }}
                          />
                        </div>
                        <span className="text-xs text-purple-600 ml-2 font-medium">
                          {asset.similarityScore}%
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* View All Button */}
          <div className="mt-4 text-center">
            <Link to="/marketplace">
              <Button variant="outline" className="w-full">
                <Sparkles className="h-4 w-4 mr-2" />
                View All Recommended Assets
              </Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default RelatedIPAssets;