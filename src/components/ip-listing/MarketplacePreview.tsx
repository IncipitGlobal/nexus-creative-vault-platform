
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Eye, 
  Heart, 
  Download, 
  Share2, 
  Star, 
  Shield, 
  Globe, 
  Calendar,
  User,
  CheckCircle,
  Sparkles
} from 'lucide-react';

interface MarketplacePreviewProps {
  data: any;
}

export const MarketplacePreview: React.FC<MarketplacePreviewProps> = ({ data }) => {
  const mockEngagement = {
    views: "25,600",
    likes: "1,890", 
    downloads: "450",
    shares: "280"
  };

  const mockCreator = {
    name: data.creatorName || "Alex Chen",
    avatar: "/placeholder.svg",
    rating: 4.9,
    verified: true,
    memberSince: "2019",
    totalWorks: 156
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Eye className="h-5 w-5 text-blue-500" />
          Marketplace Preview
        </CardTitle>
        <p className="text-sm text-gray-600">
          This is how your IP listing will appear to potential buyers
        </p>
      </CardHeader>
      <CardContent>
        <div className="bg-gradient-to-br from-gray-50 to-blue-50 p-6 rounded-lg border-2 border-dashed border-gray-200">
          
          {/* Header Section */}
          <div className="flex flex-col lg:flex-row gap-6 mb-6">
            
            {/* Hero Image */}
            <div className="lg:w-1/2">
              <div className="relative aspect-video bg-gray-200 rounded-lg overflow-hidden">
                {data.heroImage ? (
                  <img
                    src={URL.createObjectURL(data.heroImage)}
                    alt="Hero"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center">
                      <Eye className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">Hero Image Preview</p>
                    </div>
                  </div>
                )}
                
                {/* IGL Nexus Badge */}
                {data.enableTokenization && (
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white">
                      <Sparkles className="h-3 w-3 mr-1" />
                      IGL Nexus Certified
                    </Badge>
                  </div>
                )}
                
                {/* Engagement Overlay */}
                <div className="absolute bottom-3 right-3 bg-black/70 text-white px-2 py-1 rounded text-xs">
                  {mockEngagement.views} views
                </div>
              </div>
              
              {/* Gallery Thumbnails */}
              {data.galleryImages && data.galleryImages.length > 0 && (
                <div className="flex gap-2 mt-3">
                  {data.galleryImages.slice(0, 4).map((image: File, index: number) => (
                    <div key={index} className="w-16 h-16 bg-gray-200 rounded border overflow-hidden">
                      <img
                        src={URL.createObjectURL(image)}
                        alt={`Gallery ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                  {data.galleryImages.length > 4 && (
                    <div className="w-16 h-16 bg-gray-300 rounded border flex items-center justify-center text-xs text-gray-600">
                      +{data.galleryImages.length - 4}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Content Section */}
            <div className="lg:w-1/2 space-y-4">
              
              {/* Title and Category */}
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                  {data.title || "Your IP Title"}
                </h1>
                <div className="flex flex-wrap gap-2 mb-3">
                  {data.categories && data.categories.length > 0 ? (
                    data.categories.slice(0, 4).map((category: string, index: number) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {category}
                      </Badge>
                    ))
                  ) : (
                    <Badge variant="outline" className="text-xs">Category Tag</Badge>
                  )}
                  {data.categories && data.categories.length > 4 && (
                    <Badge variant="outline" className="text-xs">
                      +{data.categories.length - 4} more
                    </Badge>
                  )}
                </div>
              </div>

              {/* Creator Info */}
              <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                <img
                  src={mockCreator.avatar}
                  alt="Creator"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{mockCreator.name}</h3>
                    {mockCreator.verified && (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    )}
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 text-yellow-500 fill-current" />
                      <span className="text-xs text-gray-600">{mockCreator.rating}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      Since {mockCreator.memberSince}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      {mockCreator.totalWorks} works
                    </span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="p-3 bg-white rounded-lg border">
                <p className="text-sm text-gray-700 leading-relaxed">
                  {data.description 
                    ? data.description.length > 200 
                      ? `${data.description.substring(0, 200)}...`
                      : data.description
                    : "Your IP description will appear here. This is where potential buyers will learn about your creative work, its applications, and unique features."
                  }
                </p>
              </div>

              {/* Pricing Preview */}
              <div className="p-4 bg-white rounded-lg border">
                <h4 className="font-semibold mb-3">License Options</h4>
                <div className="space-y-2">
                  {data.standardPrice > 0 && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Standard License</span>
                      <span className="font-semibold text-blue-600">${data.standardPrice}</span>
                    </div>
                  )}
                  {data.extendedPrice > 0 && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Extended License</span>
                      <span className="font-semibold text-purple-600">${data.extendedPrice}</span>
                    </div>
                  )}
                  {data.exclusivePrice > 0 && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Exclusive License</span>
                      <span className="font-semibold text-green-600">${data.exclusivePrice}</span>
                    </div>
                  )}
                  {(!data.standardPrice && !data.extendedPrice && !data.exclusivePrice) && (
                    <div className="text-sm text-gray-500 text-center py-2">
                      Pricing will appear here after configuration
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t pt-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              
              {/* Engagement Stats */}
              <div className="flex gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  <span>{mockEngagement.views}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Heart className="h-4 w-4" />
                  <span>{mockEngagement.likes}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Download className="h-4 w-4" />
                  <span>{mockEngagement.downloads}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Share2 className="h-4 w-4" />
                  <span>{mockEngagement.shares}</span>
                </div>
              </div>

              {/* Usage Rights Indicators */}
              <div className="flex gap-2">
                {data.commercialUse && (
                  <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                    <Globe className="h-3 w-3 mr-1" />
                    Commercial
                  </Badge>
                )}
                {data.worldwideLicensing && (
                  <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                    <Globe className="h-3 w-3 mr-1" />
                    Worldwide
                  </Badge>
                )}
                {data.enableTokenization && (
                  <Badge variant="outline" className="text-xs bg-purple-50 text-purple-700 border-purple-200">
                    <Shield className="h-3 w-3 mr-1" />
                    IGL Nexus
                  </Badge>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mt-4">
              <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
                License Now
              </Button>
              <Button variant="outline" className="flex-1">
                Preview Download
              </Button>
              <Button variant="outline" size="icon">
                <Heart className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Preview Note */}
        <div className="mt-4 p-3 bg-blue-50 rounded border border-blue-200">
          <p className="text-sm text-blue-700">
            <strong>Preview Note:</strong> This is a live preview of how your listing will appear in the IGL marketplace. 
            The engagement stats shown are examples - your actual listing will start with zero engagement and grow over time.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
