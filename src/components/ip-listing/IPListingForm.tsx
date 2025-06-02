import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Check, ChevronLeft, ChevronRight, Save, Eye, AlertCircle } from 'lucide-react';
import { BasicInfoStep } from './steps/BasicInfoStep';
import { MediaAssetsStep } from './steps/MediaAssetsStep';
import { CreatorProfileStep } from './steps/CreatorProfileStep';
import { EnhancedTokenizationStep } from './steps/EnhancedTokenizationStep';
import { DynamicPricingStep } from './steps/DynamicPricingStep';
import { ReviewStep } from './steps/ReviewStep';

interface IPListingData {
  // Basic Info
  title: string;
  description: string;
  categories: string[];
  primaryCategory: string;
  keywords: string[];
  
  // Media Assets
  heroImage: File | null;
  galleryImages: File[];
  
  // Creator Profile
  creatorName: string;
  specialization: string;
  location: string;
  portfolioUrl: string;
  socialLinks: {
    twitter: string;
    instagram: string;
    behance: string;
  };
  yearsExperience: string;
  
  // Tokenization
  enableTokenization: boolean;
  tokenId: string;
  tokenMetadata: object;
  
  // Certificate
  ipCertificateHash: string;
  registrationDate: Date;
  verificationStatus: 'pending' | 'verified' | 'rejected';
  
  // Usage Rights
  commercialUse: boolean;
  personalUse: boolean;
  worldwideLicensing: boolean;
  resaleRights: boolean;
  modificationRights: boolean;
  territoryRestrictions: string[];
  licenseDuration: string;
  attributionRequirements: string;
  
  // Pricing
  standardPrice: number;
  standardFeatures: string[];
  extendedPrice: number;
  extendedFeatures: string[];
  extendedDiscount: number;
  exclusivePrice: number;
  exclusiveFeatures: string[];
  
  // Royalty & Revenue
  royaltyPercentage: number;
  platformFee: number;
  paymentSchedule: string;
  minimumPayout: number;
  
  // AI Valuation
  estimatedValue: number;
  aiConfidence: number;
  valuationFactors: string[];
  trendIndicator: 'up' | 'down' | 'stable';
  
  // Status
  status: 'draft' | 'under-review' | 'published' | 'rejected';
  completionPercentage: number;
  
  // Advanced Licensing
  globalLicense: boolean;
  selectedRegions: string[];
  selectedCountries: string[];
  excludedTerritories: string[];
  customConditions: string[];
  numberOfTiers: number;
  customTiers: string[];
  territoryPricingEnabled: boolean;
  autoRuleCheckingEnabled: boolean;
  detectedRules: string[];
  customRules: string[];
  
  // Enhanced tokenization fields
  paymentMethod: 'stripe' | 'bank' | 'paypal';
  paymentDetails: object;
  certificateId: string;
  certificateGenerated: boolean;
  userVerified: boolean;
  
  // Territory and licensing consolidation
  territorySettings: {
    globalLicense: boolean;
    selectedRegions: string[];
    selectedCountries: string[];
    excludedTerritories: string[];
  };
  
  // AI pricing suggestions with territory data
  aiPricingSuggestions: {
    territories: string[];
    suggestions: object[];
    marketAnalysis: object;
  };
}

const IPListingForm: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [validationErrors, setValidationErrors] = useState<any>({});
  const [formData, setFormData] = useState<IPListingData>({
    title: '',
    description: '',
    categories: [],
    primaryCategory: '',
    keywords: [],
    heroImage: null,
    galleryImages: [],
    creatorName: 'Alex Chen',
    specialization: 'Digital artist specializing in cyberpunk and futuristic aesthetics',
    location: 'San Francisco, CA',
    portfolioUrl: '',
    socialLinks: {
      twitter: '',
      instagram: '',
      behance: ''
    },
    yearsExperience: '5+ years',
    enableTokenization: false,
    tokenId: '',
    tokenMetadata: {},
    ipCertificateHash: '',
    registrationDate: new Date(),
    verificationStatus: 'pending',
    commercialUse: false,
    personalUse: false,
    worldwideLicensing: false,
    resaleRights: false,
    modificationRights: false,
    territoryRestrictions: [],
    licenseDuration: '',
    attributionRequirements: '',
    standardPrice: 0,
    standardFeatures: [],
    extendedPrice: 0,
    extendedFeatures: [],
    extendedDiscount: 0,
    exclusivePrice: 0,
    exclusiveFeatures: [],
    royaltyPercentage: 10,
    platformFee: 5,
    paymentSchedule: 'monthly',
    minimumPayout: 50,
    estimatedValue: 0,
    aiConfidence: 0,
    valuationFactors: [],
    trendIndicator: 'stable',
    status: 'draft',
    completionPercentage: 0,
    globalLicense: true,
    selectedRegions: [],
    selectedCountries: [],
    excludedTerritories: [],
    customConditions: [],
    numberOfTiers: 2,
    customTiers: [],
    territoryPricingEnabled: false,
    autoRuleCheckingEnabled: false,
    detectedRules: [],
    customRules: [],
    
    // New consolidated fields
    paymentMethod: 'stripe',
    paymentDetails: {},
    certificateId: '',
    certificateGenerated: false,
    userVerified: false, // This would come from Supabase user profile
    
    territorySettings: {
      globalLicense: true,
      selectedRegions: [],
      selectedCountries: [],
      excludedTerritories: []
    },
    
    aiPricingSuggestions: {
      territories: [],
      suggestions: [],
      marketAnalysis: {}
    }
  });

  const steps = [
    { title: 'Basic Information', component: BasicInfoStep },
    { title: 'Media Assets', component: MediaAssetsStep },
    { title: 'Creator Profile', component: CreatorProfileStep },
    { title: 'Enhanced Tokenization & Licensing', component: EnhancedTokenizationStep },
    { title: 'Dynamic Pricing & Territory', component: DynamicPricingStep },
    { title: 'Review & Certificate Generation', component: ReviewStep }
  ];

  const progress = ((currentStep + 1) / steps.length) * 100;

  const validateCurrentStep = () => {
    const errors: any = {};
    
    if (currentStep === 0) {
      // Basic Information validation
      if (!formData.title || formData.title.trim() === '') {
        errors.title = 'IP title is required';
      }
      if (!formData.description || formData.description.trim() === '') {
        errors.description = 'Detailed description is required';
      }
      if (!formData.primaryCategory) {
        errors.primaryCategory = 'Primary category is required';
      }
    } else if (currentStep === 1) {
      // Media Assets validation
      if (!formData.heroImage) {
        errors.heroImage = 'Hero image is required';
      }
    } else if (currentStep === 3) {
      // Enhanced Tokenization validation
      if (!formData.ipCertificateHash || formData.ipCertificateHash.trim() === '') {
        errors.ipCertificateHash = 'IP Certificate Hash is required';
      }
    }
    
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNext = () => {
    if (validateCurrentStep()) {
      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1);
        setValidationErrors({});
      }
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setValidationErrors({});
    }
  };

  const handleSaveDraft = () => {
    console.log('Saving draft...', formData);
    // Auto-save functionality will be implemented with Supabase
  };

  const handlePreview = () => {
    console.log('Opening preview...', formData);
    // Preview modal implementation
  };

  const handleSubmit = () => {
    console.log('Submitting form...', formData);
    
    // Enhanced submission logic based on user verification
    if (formData.userVerified) {
      console.log('Verified user - Direct listing to marketplace');
      // Direct marketplace publishing
    } else {
      console.log('Unverified user - Submitting for review');
      // Standard review process
    }
    
    // Generate certificate and send via email (Resend integration)
    generateCertificate();
  };

  const generateCertificate = () => {
    const certificateId = `CERT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    setFormData(prev => ({
      ...prev,
      certificateId,
      certificateGenerated: true
    }));
    
    console.log('Certificate generated:', certificateId);
    // This would integrate with Supabase storage and Resend email
  };

  const CurrentStepComponent = steps[currentStep].component;

  // Helper function to get props for current step
  const getStepProps = () => {
    const baseProps = {
      data: formData,
      onChange: setFormData
    };

    // Only add validationErrors for steps that need it
    if (currentStep === 0 || currentStep === 1 || currentStep === 3) {
      return {
        ...baseProps,
        validationErrors
      };
    }

    return baseProps;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
      <div className="max-w-5xl mx-auto px-4">
        {/* Enhanced Header */}
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="p-3 bg-blue-100 rounded-full">
              <Save className="h-8 w-8 text-blue-600" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Create IP Listing
              </h1>
              <p className="text-lg text-gray-600 mt-2">
                Transform your creativity into tokenized intellectual property
              </p>
            </div>
          </div>
          
          {/* Quick Stats */}
          <div className="flex justify-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Auto-save enabled</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>Tokenization ready</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span>AI valuation</span>
            </div>
          </div>
        </div>

        {/* Enhanced Progress Section */}
        <Card className="mb-6 border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-gray-900">Form Progress</h3>
                <p className="text-sm text-gray-500">
                  Step {currentStep + 1} of {steps.length} • {Math.round(progress)}% complete
                </p>
              </div>
              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                {steps[currentStep].title}
              </Badge>
            </div>
            
            <Progress value={progress} className="mb-6 h-2" />
            
            {/* Enhanced Step Indicators */}
            <div className="grid grid-cols-4 lg:grid-cols-8 gap-2">
              {steps.map((step, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-all duration-300 ${
                    index < currentStep 
                      ? 'bg-green-500 text-white shadow-lg' 
                      : index === currentStep
                      ? 'bg-blue-600 text-white shadow-lg ring-4 ring-blue-200'
                      : 'bg-gray-200 text-gray-500'
                  }`}>
                    {index < currentStep ? (
                      <Check className="h-5 w-5" />
                    ) : (
                      index + 1
                    )}
                  </div>
                  <span className={`text-xs text-center leading-tight ${
                    index <= currentStep ? 'text-gray-700 font-medium' : 'text-gray-400'
                  }`}>
                    {step.title}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Validation Error Alert */}
        {Object.keys(validationErrors).length > 0 && (
          <Card className="mb-6 border-red-200 bg-red-50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <AlertCircle className="h-5 w-5 text-red-600" />
                <div>
                  <h4 className="font-medium text-red-900">Please complete required fields</h4>
                  <p className="text-sm text-red-700 mt-1">
                    Complete all mandatory fields marked with * to proceed to the next step.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Enhanced Form Content */}
        <Card className="mb-6 border-0 shadow-xl bg-white/90 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 border-b">
            <CardTitle className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-lg shadow-sm">
                {React.createElement(steps[currentStep].component === BasicInfoStep ? Save : 
                  steps[currentStep].component === MediaAssetsStep ? Eye :
                  steps[currentStep].component === CreatorProfileStep ? Save :
                  steps[currentStep].component === EnhancedTokenizationStep ? Save :
                  Save, { className: "h-5 w-5 text-blue-600" })}
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">{steps[currentStep].title}</h2>
                <p className="text-sm text-gray-600 font-normal">
                  {currentStep === 0 && "Enter basic information about your intellectual property"}
                  {currentStep === 1 && "Upload and preview your media assets"}
                  {currentStep === 2 && "Configure your creator profile settings"}
                  {currentStep === 3 && "Complete tokenization with AI-powered rules, territory selection, and payment setup"}
                  {currentStep === 4 && "Configure dynamic pricing with territory adjustments and market analysis"}
                  {currentStep === 5 && "Review everything and generate your Digital Certificate of Ownership"}
                </p>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <CurrentStepComponent {...getStepProps()} />
          </CardContent>
        </Card>

        {/* Enhanced Navigation */}
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex justify-between items-center">
              <div className="flex space-x-3">
                <Button 
                  variant="outline" 
                  onClick={handleSaveDraft}
                  className="flex items-center gap-2 hover:bg-blue-50 border-blue-200"
                >
                  <Save className="h-4 w-4" />
                  Save Draft
                </Button>
                <Button 
                  variant="outline" 
                  onClick={handlePreview}
                  className="flex items-center gap-2 hover:bg-purple-50 border-purple-200"
                >
                  <Eye className="h-4 w-4" />
                  Preview
                </Button>
              </div>

              <div className="flex space-x-3">
                <Button 
                  variant="outline" 
                  onClick={handlePrevious}
                  disabled={currentStep === 0}
                  className="flex items-center gap-2"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>
                
                {currentStep === steps.length - 1 ? (
                  <Button 
                    onClick={handleSubmit} 
                    className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg"
                  >
                    Submit for Review
                    <Check className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button 
                    onClick={handleNext} 
                    className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  >
                    Next Step
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default IPListingForm;
