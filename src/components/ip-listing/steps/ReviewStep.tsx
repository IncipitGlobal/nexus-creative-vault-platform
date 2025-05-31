
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Check, Edit, Image as ImageIcon, User, Shield, Settings, DollarSign } from 'lucide-react';

interface ReviewStepProps {
  data: any;
  onChange: (data: any) => void;
}

export const ReviewStep: React.FC<ReviewStepProps> = ({ data, onChange }) => {
  const sections = [
    {
      title: 'Basic Information',
      icon: Edit,
      items: [
        { label: 'Title', value: data.title || 'Not provided' },
        { label: 'Description', value: data.description ? `${data.description.substring(0, 100)}...` : 'Not provided' },
        { label: 'Primary Category', value: data.primaryCategory || 'Not selected' },
        { label: 'Tags', value: data.categories.length > 0 ? `${data.categories.length} tags selected` : 'No tags' }
      ]
    },
    {
      title: 'Media Assets',
      icon: ImageIcon,
      items: [
        { label: 'Hero Image', value: data.heroImage ? 'Uploaded' : 'Not uploaded' },
        { label: 'Gallery Images', value: `${data.galleryImages.length} images` }
      ]
    },
    {
      title: 'Creator Profile',
      icon: User,
      items: [
        { label: 'Creator Name', value: data.creatorName || 'Not provided' },
        { label: 'Specialization', value: data.specialization || 'Not provided' },
        { label: 'Location', value: data.location || 'Not provided' },
        { label: 'Portfolio URL', value: data.portfolioUrl || 'Not provided' }
      ]
    },
    {
      title: 'Certificate & Verification',
      icon: Shield,
      items: [
        { label: 'Registration Date', value: data.registrationDate?.toLocaleDateString() || new Date().toLocaleDateString() },
        { label: 'Certificate Hash', value: data.certificateHash || 'Not provided' },
        { label: 'Verification Status', value: data.verificationStatus || 'Pending' }
      ]
    },
    {
      title: 'Usage Rights',
      icon: Settings,
      items: [
        { label: 'Commercial Use', value: data.commercialUse ? 'Allowed' : 'Not allowed' },
        { label: 'Personal Use', value: data.personalUse ? 'Allowed' : 'Not allowed' },
        { label: 'Worldwide Licensing', value: data.worldwideLicensing ? 'Available' : 'Restricted' },
        { label: 'Resale Rights', value: data.resaleRights ? 'Transferable' : 'Non-transferable' }
      ]
    },
    {
      title: 'Pricing Tiers',
      icon: DollarSign,
      items: [
        { label: 'Standard License', value: data.standardPrice ? `$${data.standardPrice}` : 'Not set' },
        { label: 'Extended License', value: data.extendedPrice ? `$${data.extendedPrice}` : 'Not set' },
        { label: 'Exclusive License', value: data.exclusivePrice ? `$${data.exclusivePrice}` : 'Not set' }
      ]
    }
  ];

  const getCompletionStatus = () => {
    const required = [
      data.title,
      data.description,
      data.primaryCategory,
      data.heroImage,
      data.certificateHash,
      data.standardPrice > 0
    ];
    const completed = required.filter(Boolean).length;
    return { completed, total: required.length };
  };

  const { completed, total } = getCompletionStatus();
  const isComplete = completed === total;

  return (
    <div className="space-y-6">
      {/* Completion Status */}
      <Card className={`${isComplete ? 'bg-green-50 border-green-200' : 'bg-yellow-50 border-yellow-200'}`}>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-full ${isComplete ? 'bg-green-100' : 'bg-yellow-100'}`}>
              <Check className={`h-6 w-6 ${isComplete ? 'text-green-600' : 'text-yellow-600'}`} />
            </div>
            <div>
              <h3 className={`text-lg font-semibold ${isComplete ? 'text-green-900' : 'text-yellow-900'}`}>
                {isComplete ? 'Ready to Submit!' : 'Almost There!'}
              </h3>
              <p className={`${isComplete ? 'text-green-700' : 'text-yellow-700'}`}>
                {completed}/{total} required fields completed
                {!isComplete && ' - Please complete the missing information before submitting'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Review Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sections.map((section, index) => {
          const Icon = section.icon;
          return (
            <Card key={index}>
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Icon className="h-5 w-5" />
                  {section.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {section.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex justify-between items-start">
                      <span className="text-sm font-medium text-gray-600">{item.label}</span>
                      <span className="text-sm text-gray-900 text-right max-w-[60%]">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Preview Card */}
      <Card>
        <CardHeader>
          <CardTitle>Marketplace Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-white border rounded-lg p-6">
            <div className="flex gap-6">
              {/* Preview Image */}
              <div className="w-48 h-32 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
                {data.heroImage ? (
                  <img
                    src={URL.createObjectURL(data.heroImage)}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ImageIcon className="h-12 w-12 text-gray-400" />
                )}
              </div>

              {/* Preview Content */}
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2">{data.title || 'IP Title'}</h3>
                <p className="text-gray-600 text-sm mb-3">
                  {data.description ? 
                    `${data.description.substring(0, 150)}...` : 
                    'IP description will appear here...'
                  }
                </p>
                
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
                    <span className="text-sm font-medium">{data.creatorName || 'Creator Name'}</span>
                  </div>
                  {data.verificationStatus === 'verified' && (
                    <Badge className="bg-green-100 text-green-800 text-xs">Verified</Badge>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  {data.standardPrice > 0 && (
                    <div className="text-lg font-bold text-blue-600">
                      From ${data.standardPrice}
                    </div>
                  )}
                  {data.categories.length > 0 && (
                    <div className="flex gap-1">
                      {data.categories.slice(0, 3).map((category: string, index: number) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {category}
                        </Badge>
                      ))}
                      {data.categories.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{data.categories.length - 3}
                        </Badge>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Final Actions */}
      <Card className="bg-gray-50">
        <CardContent className="p-6">
          <h4 className="font-semibold mb-3">Before You Submit</h4>
          <div className="space-y-2 text-sm text-gray-600 mb-4">
            <div className="flex items-start gap-2">
              <Check className="h-4 w-4 text-green-600 mt-0.5" />
              <span>Your IP will be reviewed by our team within 24-48 hours</span>
            </div>
            <div className="flex items-start gap-2">
              <Check className="h-4 w-4 text-green-600 mt-0.5" />
              <span>You'll receive email notifications about the review status</span>
            </div>
            <div className="flex items-start gap-2">
              <Check className="h-4 w-4 text-green-600 mt-0.5" />
              <span>You can edit your listing after approval if needed</span>
            </div>
          </div>
          
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1">
              Save as Draft
            </Button>
            <Button 
              className="flex-1" 
              disabled={!isComplete}
            >
              Submit for Review
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
