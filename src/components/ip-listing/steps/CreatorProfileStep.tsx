
import React from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Globe, User } from 'lucide-react';

interface CreatorProfileStepProps {
  data: any;
  onChange: (data: any) => void;
}

export const CreatorProfileStep: React.FC<CreatorProfileStepProps> = ({ data, onChange }) => {
  // Mock data that would come from user account
  const mockUserData = {
    name: 'John Doe',
    profileImage: '/placeholder.svg',
    bio: 'Digital artist specializing in cyberpunk and futuristic designs',
    memberSince: '2023',
    totalWorks: 47,
    verificationStatus: 'verified'
  };

  return (
    <div className="space-y-6">
      {/* Auto-populated Creator Info */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <img
              src={mockUserData.profileImage}
              alt="Creator"
              className="w-16 h-16 rounded-full object-cover"
            />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-lg font-semibold">{mockUserData.name}</h3>
                {mockUserData.verificationStatus === 'verified' && (
                  <Badge className="bg-green-100 text-green-800">Verified Creator</Badge>
                )}
              </div>
              <p className="text-gray-600 mb-3">{mockUserData.bio}</p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Member since {mockUserData.memberSince}
                </div>
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  {mockUserData.totalWorks} works
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Creator Name */}
      <div>
        <Label htmlFor="creatorName" className="text-base font-medium">
          Creator Name
        </Label>
        <Input
          id="creatorName"
          value={data.creatorName || mockUserData.name}
          onChange={(e) => onChange({ ...data, creatorName: e.target.value })}
          className="mt-2"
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
          placeholder="Describe your artistic specialization and unique style..."
          rows={3}
          className="mt-2"
        />
        <p className="text-sm text-gray-500 mt-1">
          Help buyers understand your creative expertise and style
        </p>
      </div>

      {/* Location */}
      <div>
        <Label htmlFor="location" className="text-base font-medium">
          Location
        </Label>
        <div className="relative mt-2">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            id="location"
            value={data.location}
            onChange={(e) => onChange({ ...data, location: e.target.value })}
            placeholder="City, Country"
            className="pl-10"
          />
        </div>
        <p className="text-sm text-gray-500 mt-1">
          Optional: Let buyers know your geographic location
        </p>
      </div>

      {/* Portfolio Website */}
      <div>
        <Label htmlFor="portfolioUrl" className="text-base font-medium">
          Portfolio Website URL
        </Label>
        <div className="relative mt-2">
          <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            id="portfolioUrl"
            value={data.portfolioUrl}
            onChange={(e) => onChange({ ...data, portfolioUrl: e.target.value })}
            placeholder="https://yourportfolio.com"
            className="pl-10"
          />
        </div>
        <p className="text-sm text-gray-500 mt-1">
          Optional: Link to your external portfolio or website
        </p>
      </div>

      {/* Creator Stats Preview */}
      <Card>
        <CardContent className="p-6">
          <h4 className="font-semibold mb-4">Creator Profile Preview</h4>
          <div className="bg-white border rounded-lg p-4">
            <div className="flex items-start gap-4">
              <img
                src={mockUserData.profileImage}
                alt="Creator"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h5 className="font-medium">{data.creatorName || mockUserData.name}</h5>
                  <Badge variant="secondary" className="text-xs">Verified</Badge>
                </div>
                {data.specialization && (
                  <p className="text-sm text-gray-600 mb-2">{data.specialization}</p>
                )}
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  {data.location && (
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {data.location}
                    </div>
                  )}
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    Member since {mockUserData.memberSince}
                  </div>
                  <div>{mockUserData.totalWorks} works</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
