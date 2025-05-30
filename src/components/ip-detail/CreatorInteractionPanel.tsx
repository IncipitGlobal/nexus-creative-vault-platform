
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { 
  User, 
  Eye, 
  MessageCircle, 
  Award, 
  Star,
  Users,
  Calendar,
  Heart,
  CheckCircle,
  ExternalLink
} from 'lucide-react';

interface CreatorProfile {
  name: string;
  avatar: string;
  bio: string;
  verified: boolean;
  rating: number;
  followers: number;
  totalWorks: number;
  joinDate: string;
  location: string;
  isFollowed?: boolean;
}

interface CreatorInteractionPanelProps {
  creator: CreatorProfile;
  onFollowClick: () => void;
  onViewPortfolio: () => void;
  onContactCreator: () => void;
}

const CreatorInteractionPanel: React.FC<CreatorInteractionPanelProps> = ({
  creator,
  onFollowClick,
  onViewPortfolio,
  onContactCreator
}) => {
  const [isFollowed, setIsFollowed] = useState(creator.isFollowed || false);
  const [isHovered, setIsHovered] = useState(false);

  const handleFollowClick = () => {
    setIsFollowed(!isFollowed);
    onFollowClick();
  };

  return (
    <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 animate-fade-in">
      <CardContent className="p-6">
        {/* Creator Header */}
        <div className="flex items-center space-x-4 mb-6">
          <div className="relative">
            <Avatar className="h-16 w-16 ring-2 ring-blue-200 hover:ring-blue-400 transition-all duration-300">
              <AvatarImage src={creator.avatar} />
              <AvatarFallback>{creator.name[0]}</AvatarFallback>
            </Avatar>
            {creator.verified && (
              <div className="absolute -bottom-1 -right-1 bg-blue-500 rounded-full p-1 animate-pulse">
                <Award className="h-4 w-4 text-white" />
              </div>
            )}
          </div>
          
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="font-bold text-lg text-gray-900">{creator.name}</h3>
              {creator.verified && (
                <CheckCircle className="h-5 w-5 text-blue-500" />
              )}
            </div>
            <p className="text-gray-600 text-sm mb-2">{creator.bio}</p>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                <span className="font-medium">{creator.rating}</span>
              </div>
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-1" />
                <span>{creator.followers.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg hover:from-blue-100 hover:to-indigo-100 transition-all duration-300">
            <div className="font-bold text-lg text-blue-600">{creator.totalWorks}</div>
            <div className="text-sm text-gray-600">Total Works</div>
          </div>
          <div className="text-center p-3 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg hover:from-green-100 hover:to-emerald-100 transition-all duration-300">
            <div className="font-bold text-lg text-green-600">{creator.joinDate}</div>
            <div className="text-sm text-gray-600">Member Since</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button 
            className={`w-full transition-all duration-300 transform hover:scale-105 ${
              isFollowed 
                ? 'bg-green-500 hover:bg-green-600' 
                : 'bg-blue-500 hover:bg-blue-600'
            }`}
            onClick={handleFollowClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {isFollowed ? (
              <>
                <CheckCircle className="h-4 w-4 mr-2" />
                Following
              </>
            ) : (
              <>
                <Heart className="h-4 w-4 mr-2" />
                Follow Creator
              </>
            )}
          </Button>
          
          <Button 
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105" 
            onClick={onViewPortfolio}
          >
            <Eye className="h-4 w-4 mr-2" />
            View Portfolio
            <ExternalLink className="h-4 w-4 ml-2" />
          </Button>
          
          <Button 
            variant="outline" 
            className="w-full hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 border-2 hover:border-blue-300"
            onClick={onContactCreator}
          >
            <MessageCircle className="h-4 w-4 mr-2" />
            Contact Creator
          </Button>
        </div>

        {/* Additional Info */}
        <div className="mt-6 p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center text-sm text-gray-600">
            <Calendar className="h-4 w-4 mr-2" />
            <span>Located in {creator.location}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CreatorInteractionPanel;
