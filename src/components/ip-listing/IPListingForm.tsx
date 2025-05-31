
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Check, ChevronLeft, ChevronRight, Save, Eye } from 'lucide-react';
import { BasicInfoStep } from './steps/BasicInfoStep';
import { MediaAssetsStep } from './steps/MediaAssetsStep';
import { CreatorProfileStep } from './steps/CreatorProfileStep';
import { CertificateStep } from './steps/CertificateStep';
import { UsageRightsStep } from './steps/UsageRightsStep';
import { PricingStep } from './steps/PricingStep';
import { ReviewStep } from './steps/ReviewStep';

interface IPListingData {
  // Basic Info
  title: string;
  description: string;
  categories: string[];
  primaryCategory: string;
  
  // Media Assets
  heroImage: File | null;
  galleryImages: File[];
  
  // Creator Profile
  creatorName: string;
  specialization: string;
  location: string;
  portfolioUrl: string;
  
  // Certificate
  certificateHash: string;
  registrationDate: Date;
  verificationStatus: 'pending' | 'verified' | 'rejected';
  
  // Usage Rights
  commercialUse: boolean;
  personalUse: boolean;
  worldwideLicensing: boolean;
  resaleRights: boolean;
  
  // Pricing
  standardPrice: number;
  standardFeatures: string[];
  extendedPrice: number;
  extendedFeatures: string[];
  extendedDiscount: number;
  exclusivePrice: number;
  exclusiveFeatures: string[];
  
  // AI Valuation
  estimatedValue: number;
  aiConfidence: number;
  trendIndicator: 'up' | 'down' | 'stable';
  
  // Status
  status: 'draft' | 'under-review' | 'published' | 'rejected';
}

const IPListingForm: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<IPListingData>({
    title: '',
    description: '',
    categories: [],
    primaryCategory: '',
    heroImage: null,
    galleryImages: [],
    creatorName: 'John Doe',
    specialization: '',
    location: '',
    portfolioUrl: '',
    certificateHash: '',
    registrationDate: new Date(),
    verificationStatus: 'pending',
    commercialUse: false,
    personalUse: false,
    worldwideLicensing: false,
    resaleRights: false,
    standardPrice: 0,
    standardFeatures: [],
    extendedPrice: 0,
    extendedFeatures: [],
    extendedDiscount: 0,
    exclusivePrice: 0,
    exclusiveFeatures: [],
    estimatedValue: 0,
    aiConfidence: 0,
    trendIndicator: 'stable',
    status: 'draft'
  });

  const steps = [
    { title: 'Basic Information', component: BasicInfoStep },
    { title: 'Media Assets', component: MediaAssetsStep },
    { title: 'Creator Profile', component: CreatorProfileStep },
    { title: 'Certificate & Verification', component: CertificateStep },
    { title: 'Usage Rights', component: UsageRightsStep },
    { title: 'Pricing Tiers', component: PricingStep },
    { title: 'Review & Submit', component: ReviewStep }
  ];

  const progress = ((currentStep + 1) / steps.length) * 100;

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSaveDraft = () => {
    console.log('Saving draft...', formData);
    // Implementation for save draft
  };

  const handlePreview = () => {
    console.log('Opening preview...', formData);
    // Implementation for preview
  };

  const handleSubmit = () => {
    console.log('Submitting form...', formData);
    // Implementation for form submission
  };

  const CurrentStepComponent = steps[currentStep].component;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create IP Listing</h1>
          <p className="text-gray-600">Submit your intellectual property to the marketplace</p>
        </div>

        {/* Progress Bar */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Progress</h3>
              <Badge variant="outline">{currentStep + 1} of {steps.length}</Badge>
            </div>
            <Progress value={progress} className="mb-4" />
            
            {/* Step Indicators */}
            <div className="flex justify-between text-sm">
              {steps.map((step, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 ${
                    index <= currentStep 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-200 text-gray-500'
                  }`}>
                    {index < currentStep ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      index + 1
                    )}
                  </div>
                  <span className={`text-center ${
                    index <= currentStep ? 'text-blue-600 font-medium' : 'text-gray-500'
                  }`}>
                    {step.title}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Form Content */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>{steps[currentStep].title}</CardTitle>
          </CardHeader>
          <CardContent>
            <CurrentStepComponent 
              data={formData} 
              onChange={setFormData}
            />
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <div className="flex space-x-3">
            <Button 
              variant="outline" 
              onClick={handleSaveDraft}
              className="flex items-center"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            <Button 
              variant="outline" 
              onClick={handlePreview}
              className="flex items-center"
            >
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </Button>
          </div>

          <div className="flex space-x-3">
            <Button 
              variant="outline" 
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className="flex items-center"
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>
            
            {currentStep === steps.length - 1 ? (
              <Button onClick={handleSubmit} className="flex items-center">
                Submit for Review
              </Button>
            ) : (
              <Button onClick={handleNext} className="flex items-center">
                Next
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default IPListingForm;
