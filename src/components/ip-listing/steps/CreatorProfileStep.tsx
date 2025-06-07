
import React from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, MapPin, Globe, User, Twitter, Instagram, Award, Eye, Facebook } from 'lucide-react';

interface CreatorProfileStepProps {
  data: any;
  onChange: (data: any) => void;
}

export const CreatorProfileStep: React.FC<CreatorProfileStepProps> = ({ data, onChange }) => {
  // Mock data that would come from user account
  const mockUserData = {
    name: 'Alex Chen',
    profileImage: '/placeholder.svg',
    bio: 'Digital artist specializing in cyberpunk and futuristic designs with 5+ years of experience',
    memberSince: '2019',
    totalWorks: 156,
    rating: 4.9,
    verificationStatus: 'verified'
  };

  const updateSocialLink = (platform: string, url: string) => {
    onChange({
      ...data,
      socialLinks: {
        ...data.socialLinks,
        [platform]: url
      }
    });
  };

  return (
    <div className="space-y-8">
      {/* Auto-populated Creator Info */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-6">
            <div className="relative">
              <img
                src={mockUserData.profileImage}
                alt="IP Owner"
                className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
              />
              {mockUserData.verificationStatus === 'verified' && (
                <div className="absolute -bottom-1 -right-1 p-1 bg-green-500 rounded-full">
                  <Award className="h-4 w-4 text-white" />
                </div>
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-xl font-bold text-gray-900">{mockUserData.name}</h3>
                <Badge className="bg-green-100 text-green-800">Verified IP Owner</Badge>
                <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                  ⭐ {mockUserData.rating}
                </Badge>
              </div>
              <p className="text-gray-600 mb-4 leading-relaxed">{mockUserData.bio}</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="h-4 w-4 text-blue-500" />
                  <span>Since {mockUserData.memberSince}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <User className="h-4 w-4 text-purple-500" />
                  <span>{mockUserData.totalWorks} works</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Award className="h-4 w-4 text-green-500" />
                  <span>Top IP Owner</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Globe className="h-4 w-4 text-orange-500" />
                  <span>Global reach</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* IP Owner Name - Updated Label */}
      <div>
        <Label htmlFor="creatorName" className="text-base font-medium flex items-center gap-2">
          <User className="h-4 w-4" />
          IP Owner Name
        </Label>
        <Input
          id="creatorName"
          value={data.creatorName || mockUserData.name}
          onChange={(e) => onChange({ ...data, creatorName: e.target.value })}
          className="mt-2 bg-gray-50"
          disabled
        />
        <p className="text-sm text-gray-500 mt-1">
          This is automatically populated from your account profile
        </p>
      </div>

      {/* Specialization */}
      <div>
        <Label htmlFor="specialization" className="text-base font-medium">
          Specialization Description
        </Label>
        <Textarea
          id="specialization"
          value={data.specialization}
          onChange={(e) => onChange({ ...data, specialization: e.target.value })}
          placeholder="Describe your artistic specialization, unique style, and creative expertise..."
          rows={4}
          className="mt-2"
        />
        <p className="text-sm text-gray-500 mt-1">
          Help buyers understand your creative expertise and style
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="location" className="text-base font-medium flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            Location
          </Label>
          <Input
            id="location"
            value={data.location}
            onChange={(e) => onChange({ ...data, location: e.target.value })}
            placeholder="City, Country"
            className="mt-2"
          />
          <p className="text-sm text-gray-500 mt-1">
            Optional: Geographic location
          </p>
        </div>
        <div>
          <Label className="text-base font-medium flex items-center gap-2">
            <Award className="h-4 w-4" />
            Years of Experience
          </Label>
          <Select 
            value={data.yearsExperience} 
            onValueChange={(value) => onChange({ ...data, yearsExperience: value })}
          >
            <SelectTrigger className="mt-2">
              <SelectValue placeholder="Select experience" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1-2 years">1-2 years</SelectItem>
              <SelectItem value="3-5 years">3-5 years</SelectItem>
              <SelectItem value="5-10 years">5-10 years</SelectItem>
              <SelectItem value="10+ years">10+ years</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="portfolioUrl" className="text-base font-medium flex items-center gap-2">
          <Globe className="h-4 w-4" />
          Portfolio Website URL
        </Label>
        <Input
          id="portfolioUrl"
          value={data.portfolioUrl}
          onChange={(e) => onChange({ ...data, portfolioUrl: e.target.value })}
          placeholder="https://yourportfolio.com"
          className="mt-2"
        />
        <p className="text-sm text-gray-500 mt-1">
          Optional: Link to your external portfolio or website
        </p>
      </div>

      {/* Enhanced Social Media Links - Added Pinterest */}
      <div>
        <Label className="text-base font-medium mb-4 block">Social Media Links</Label>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="twitter" className="text-sm font-medium flex items-center gap-2">
              <Twitter className="h-4 w-4 text-blue-500" />
              Twitter/X
            </Label>
            <Input
              id="twitter"
              value={data.socialLinks?.twitter || ''}
              onChange={(e) => updateSocialLink('twitter', e.target.value)}
              placeholder="https://twitter.com/username"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="instagram" className="text-sm font-medium flex items-center gap-2">
              <Instagram className="h-4 w-4 text-pink-500" />
              Instagram
            </Label>
            <Input
              id="instagram"
              value={data.socialLinks?.instagram || ''}
              onChange={(e) => updateSocialLink('instagram', e.target.value)}
              placeholder="https://instagram.com/username"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="facebook" className="text-sm font-medium flex items-center gap-2">
              <Facebook className="h-4 w-4 text-blue-600" />
              Facebook
            </Label>
            <Input
              id="facebook"
              value={data.socialLinks?.facebook || ''}
              onChange={(e) => updateSocialLink('facebook', e.target.value)}
              placeholder="https://facebook.com/username"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="pinterest" className="text-sm font-medium flex items-center gap-2">
              <div className="h-4 w-4 bg-red-500 rounded" />
              Pinterest
            </Label>
            <Input
              id="pinterest"
              value={data.socialLinks?.pinterest || ''}
              onChange={(e) => updateSocialLink('pinterest', e.target.value)}
              placeholder="https://pinterest.com/username"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="threads" className="text-sm font-medium flex items-center gap-2">
              <Globe className="h-4 w-4 text-gray-800" />
              Threads
            </Label>
            <Input
              id="threads"
              value={data.socialLinks?.threads || ''}
              onChange={(e) => updateSocialLink('threads', e.target.value)}
              placeholder="https://threads.net/@username"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="snapchat" className="text-sm font-medium flex items-center gap-2">
              <div className="h-4 w-4 bg-yellow-400 rounded" />
              Snapchat
            </Label>
            <Input
              id="snapchat"
              value={data.socialLinks?.snapchat || ''}
              onChange={(e) => updateSocialLink('snapchat', e.target.value)}
              placeholder="https://snapchat.com/add/username"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="tiktok" className="text-sm font-medium flex items-center gap-2">
              <div className="h-4 w-4 bg-black rounded" />
              TikTok
            </Label>
            <Input
              id="tiktok"
              value={data.socialLinks?.tiktok || ''}
              onChange={(e) => updateSocialLink('tiktok', e.target.value)}
              placeholder="https://tiktok.com/@username"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="behance" className="text-sm font-medium flex items-center gap-2">
              <Globe className="h-4 w-4 text-blue-600" />
              Behance
            </Label>
            <Input
              id="behance"
              value={data.socialLinks?.behance || ''}
              onChange={(e) => updateSocialLink('behance', e.target.value)}
              placeholder="https://behance.net/username"
              className="mt-1"
            />
          </div>
        </div>
        <p className="text-sm text-gray-500 mt-2">
          Optional: Link your social media profiles to build trust with buyers
        </p>
      </div>

      {/* IP Owner Profile Preview */}
      <Card>
        <CardContent className="p-6">
          <h4 className="font-semibold mb-4 flex items-center gap-2">
            <Eye className="h-4 w-4" />
            IP Owner Profile Preview
          </h4>
          <div className="bg-white border-2 border-dashed border-gray-200 rounded-lg p-6">
            <div className="flex items-start gap-4">
              <img
                src={mockUserData.profileImage}
                alt="IP Owner"
                className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h5 className="font-semibold text-lg">{data.creatorName || mockUserData.name}</h5>
                  <Badge variant="secondary" className="text-xs bg-green-100 text-green-800">Verified</Badge>
                  <Badge variant="outline" className="text-xs">⭐ {mockUserData.rating}</Badge>
                </div>
                {data.specialization && (
                  <p className="text-sm text-gray-600 mb-3 leading-relaxed">{data.specialization}</p>
                )}
                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                  {data.location && (
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {data.location}
                    </div>
                  )}
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    Since {mockUserData.memberSince}
                  </div>
                  <div className="flex items-center gap-1">
                    <Award className="h-3 w-3" />
                    {data.yearsExperience || '5+ years'}
                  </div>
                  <div>{mockUserData.totalWorks} works</div>
                </div>
                {(data.socialLinks?.twitter || data.socialLinks?.instagram || data.socialLinks?.facebook || data.socialLinks?.pinterest || data.socialLinks?.tiktok || data.portfolioUrl) && (
                  <div className="flex gap-2 mt-3 flex-wrap">
                    {data.socialLinks?.twitter && (
                      <Badge variant="outline" className="text-xs">
                        <Twitter className="h-3 w-3 mr-1" />
                        Twitter
                      </Badge>
                    )}
                    {data.socialLinks?.instagram && (
                      <Badge variant="outline" className="text-xs">
                        <Instagram className="h-3 w-3 mr-1" />
                        Instagram
                      </Badge>
                    )}
                    {data.socialLinks?.facebook && (
                      <Badge variant="outline" className="text-xs">
                        <Facebook className="h-3 w-3 mr-1" />
                        Facebook
                      </Badge>
                    )}
                    {data.socialLinks?.pinterest && (
                      <Badge variant="outline" className="text-xs">
                        <div className="h-3 w-3 bg-red-500 rounded mr-1" />
                        Pinterest
                      </Badge>
                    )}
                    {data.socialLinks?.tiktok && (
                      <Badge variant="outline" className="text-xs">
                        <div className="h-3 w-3 bg-black rounded mr-1" />
                        TikTok
                      </Badge>
                    )}
                    {data.portfolioUrl && (
                      <Badge variant="outline" className="text-xs">
                        <Globe className="h-3 w-3 mr-1" />
                        Portfolio
                      </Badge>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
