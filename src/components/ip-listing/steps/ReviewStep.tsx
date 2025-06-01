import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Check, Edit, Eye, User, Shield, Settings, DollarSign, Sparkles } from 'lucide-react';
import { MarketplacePreview } from '../MarketplacePreview';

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
        { label: 'Tags', value: data.categories.length > 0 ? `${data.categories.length} tags selected` : 'No tags' },
        { label: 'Keywords', value: data.keywords?.length > 0 ? `${data.keywords.length} keywords` : 'No keywords' }
      ]
    },
    {
      title: 'Media Assets',
      icon: Eye,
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
    },
    {
      title: 'IGL Nexus Tokenization',
      icon: Sparkles,
      items: [
        { label: 'Tokenization Enabled', value: data.enableTokenization ? 'Yes' : 'No' },
        { label: 'Nexus Certificate ID', value: data.tokenId || 'Not generated' },
        { label: 'Rule Enforcement', value: data.ruleEnforcementEnabled ? 'Active' : 'Disabled' },
        { label: 'Detected Rules', value: data.detectedRules?.length > 0 ? `${data.detectedRules.length} rules found` : 'None detected' }
      ]
    },
    {
      title: 'Enhanced Tokenization & Territory',
      icon: Sparkles,
      items: [
        { label: 'Tokenization Enabled', value: data.enableTokenization ? 'Yes' : 'No' },
        { label: 'Global License', value: data.territorySettings?.globalLicense !== false ? 'Worldwide' : 'Restricted' },
        { label: 'Selected Territories', value: data.territorySettings?.selectedRegions?.length > 0 ? `${data.territorySettings.selectedRegions.length} regions` : 'None' },
        { label: 'Payment Method', value: data.paymentMethod || 'Not selected' },
        { label: 'AI Rules Detected', value: data.detectedRules?.length > 0 ? `${data.detectedRules.length} rules` : 'None' },
        { label: 'Custom Conditions', value: data.customConditions?.length > 0 ? `${data.customConditions.length} conditions` : 'None' }
      ]
    },
    {
      title: 'Digital Certificate & Verification',
      icon: Shield,
      items: [
        { label: 'Certificate ID', value: data.certificateId || 'Will be generated' },
        { label: 'Certificate Status', value: data.certificateGenerated ? 'Generated' : 'Pending submission' },
        { label: 'User Verification', value: data.userVerified ? 'Verified Creator' : 'Standard Review Required' },
        { label: 'Hash Code', value: data.certificateHash || 'Auto-generated' }
      ]
    },
    {
      title: 'Territory-Enhanced Pricing',
      icon: DollarSign,
      items: [
        { label: 'Standard License', value: data.standardPrice ? `$${data.standardPrice}` : 'Not set' },
        { label: 'Extended License', value: data.extendedPrice ? `$${data.extendedPrice}` : 'Not set' },
        { label: 'Exclusive License', value: data.exclusivePrice ? `$${data.exclusivePrice}` : 'Not set' },
        { label: 'Territory Pricing', value: data.territorySettings?.globalLicense !== false ? 'Global rates' : 'Regional adjustments' },
        { label: 'AI Pricing Applied', value: data.aiPricingSuggestions?.suggestions ? 'Yes' : 'No' }
      ]
    }
  ];

  const getCompletionStatus = () => {
    const required = [
      data.title,
      data.description,
      data.primaryCategory,
      data.heroImage,
      data.enableTokenization,
      data.paymentMethod,
      data.standardPrice > 0
    ];
    const completed = required.filter(Boolean).length;
    return { completed, total: required.length };
  };

  const { completed, total } = getCompletionStatus();
  const isComplete = completed === total;

  return (
    <div className="space-y-6">
      {/* Marketplace Preview - Featured at Top */}
      <MarketplacePreview data={data} />

      {/* Enhanced Completion Status with User Verification */}
      <Card className={`${isComplete ? 'bg-green-50 border-green-200' : 'bg-yellow-50 border-yellow-200'}`}>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-full ${isComplete ? 'bg-green-100' : 'bg-yellow-100'}`}>
              <Check className={`h-6 w-6 ${isComplete ? 'text-green-600' : 'text-yellow-600'}`} />
            </div>
            <div className="flex-1">
              <h3 className={`text-lg font-semibold ${isComplete ? 'text-green-900' : 'text-yellow-900'}`}>
                {isComplete ? (data.userVerified ? 'Ready for Direct Publishing!' : 'Ready for Review!') : 'Almost There!'}
              </h3>
              <p className={`${isComplete ? 'text-green-700' : 'text-yellow-700'}`}>
                {completed}/{total} required fields completed
                {!isComplete && ' - Please complete the missing information before submitting'}
              </p>
              {isComplete && data.userVerified && (
                <div className="mt-2">
                  <Badge className="bg-blue-100 text-blue-800">
                    Verified Creator - Skip Review Process
                  </Badge>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Certificate Preview Integration */}
      {data.enableTokenization && (
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-blue-600" />
              Digital Certificate of Ownership Preview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <strong>Certificate will include:</strong>
                <ul className="list-disc list-inside mt-2 space-y-1 text-gray-600">
                  <li>Creator verification and profile</li>
                  <li>IP details and description</li>
                  <li>Territory licensing information</li>
                  <li>Payment and royalty settings</li>
                  <li>QR code for verification</li>
                </ul>
              </div>
              <div>
                <strong>Delivery method:</strong>
                <ul className="list-disc list-inside mt-2 space-y-1 text-gray-600">
                  <li>PDF certificate via email</li>
                  <li>Stored in your Supabase account</li>
                  <li>Download link on IP detail page</li>
                  <li>Blockchain verification hash</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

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

      {/* Enhanced Final Actions with Verification Flow */}
      <Card className="bg-gray-50">
        <CardContent className="p-6">
          <h4 className="font-semibold mb-3">
            {data.userVerified ? 'Direct Publishing' : 'Review Process'}
          </h4>
          
          {data.userVerified ? (
            <div className="space-y-2 text-sm text-gray-600 mb-4">
              <div className="flex items-start gap-2">
                <Check className="h-4 w-4 text-green-600 mt-0.5" />
                <span>Verified creator status - immediate marketplace publishing</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="h-4 w-4 text-green-600 mt-0.5" />
                <span>Digital certificate generated instantly upon submission</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="h-4 w-4 text-green-600 mt-0.5" />
                <span>Certificate emailed automatically via Resend</span>
              </div>
            </div>
          ) : (
            <div className="space-y-2 text-sm text-gray-600 mb-4">
              <div className="flex items-start gap-2">
                <Check className="h-4 w-4 text-blue-600 mt-0.5" />
                <span>Your IP will be reviewed by our team within 24-48 hours</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="h-4 w-4 text-blue-600 mt-0.5" />
                <span>Certificate generated upon approval</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="h-4 w-4 text-blue-600 mt-0.5" />
                <span>Email notifications about review status</span>
              </div>
            </div>
          )}
          
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1">
              Save as Draft
            </Button>
            <Button 
              className={`flex-1 ${data.userVerified ? 'bg-green-600 hover:bg-green-700' : ''}`}
              disabled={!isComplete}
            >
              {data.userVerified ? 'Publish to Marketplace' : 'Submit for Review'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
