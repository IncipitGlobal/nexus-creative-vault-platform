
import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Circle, ArrowLeft, ArrowRight } from 'lucide-react';

// Step Components
import { BasicInfoStep } from './steps/BasicInfoStep';
import { MediaAssetsStep } from './steps/MediaAssetsStep';
import { CreatorProfileStep } from './steps/CreatorProfileStep';
import { EnhancedTokenizationStep } from './steps/EnhancedTokenizationStep';
import { DynamicPricingStep } from './steps/DynamicPricingStep';
import { ReviewStep } from './steps/ReviewStep';

export interface IPListingData {
  // Basic Info
  title: string;
  description: string;
  primaryCategory: string;
  categories: string[];
  keywords?: string[];
  
  // Media Assets
  heroImage: string | null;
  galleryImages: string[];
  
  // Creator Profile
  creatorName: string;
  specialization: string;
  location: string;
  portfolioUrl: string;
  
  // Enhanced Tokenization
  enableTokenization: boolean;
  territorySettings: {
    globalLicense: boolean;
    selectedRegions: string[];
    selectedCountries: string[];
  };
  paymentMethod: string;
  detectedRules: string[];
  customConditions: string[];
  
  // Dynamic Pricing
  standardPrice: number;
  extendedPrice: number;
  exclusivePrice: number;
  royaltyPercentage: number;
  paymentSchedule: string;
  minimumPayout: number;
  numberOfTiers: number;
  licenseTiers: any[];
  monetizationPlatforms: string[];
  
  // Generated Data
  certificateId?: string;
  tokenHash?: string;
  certificateGenerated?: boolean;
  status?: string;
  tokenizationDate?: string;
  estimatedValue?: number;
  aiConfidence?: number;
  trendIndicator?: string;
  valuationFactors?: string[];
  estimatedTerritoryRevenue?: number;
  pricingAdjustments?: any;
  marketAnalysis?: any;
  ruleImpactAnalysis?: any;
  territoryAnalysis?: any;
  pricingSuggestions?: any;
}

const IPListingForm: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [validationErrors, setValidationErrors] = useState<any>({});
  const [data, setData] = useState<IPListingData>({
    title: '',
    description: '',
    primaryCategory: '',
    categories: [],
    keywords: [],
    heroImage: null,
    galleryImages: [],
    creatorName: '',
    specialization: '',
    location: '',
    portfolioUrl: '',
    enableTokenization: true,
    territorySettings: {
      globalLicense: true,
      selectedRegions: [],
      selectedCountries: []
    },
    paymentMethod: 'stripe',
    detectedRules: [],
    customConditions: [],
    standardPrice: 100,
    extendedPrice: 250,
    exclusivePrice: 500,
    royaltyPercentage: 10,
    paymentSchedule: 'monthly',
    minimumPayout: 50,
    numberOfTiers: 2,
    licenseTiers: [],
    monetizationPlatforms: []
  });

  const steps = [
    { id: 1, title: 'Basic Information', component: BasicInfoStep },
    { id: 2, title: 'Media Assets', component: MediaAssetsStep },
    { id: 3, title: 'Creator Profile', component: CreatorProfileStep },
    { id: 4, title: 'Enhanced Tokenization & Territory', component: EnhancedTokenizationStep },
    { id: 5, title: 'Dynamic Pricing & Territory', component: DynamicPricingStep },
    { id: 6, title: 'Review & Certificate Generation', component: ReviewStep }
  ];

  const validateStep = (stepNumber: number): boolean => {
    const errors: any = {};
    
    switch (stepNumber) {
      case 1:
        if (!data.title) errors.title = 'Title is required';
        if (!data.description) errors.description = 'Description is required';
        if (!data.primaryCategory) errors.primaryCategory = 'Primary category is required';
        break;
      case 2:
        if (!data.heroImage) errors.heroImage = 'Hero image is required';
        break;
      case 3:
        if (!data.creatorName) errors.creatorName = 'Creator name is required';
        break;
      case 4:
        if (!data.paymentMethod) errors.paymentMethod = 'Payment method is required';
        break;
      case 5:
        if (!data.standardPrice || data.standardPrice <= 0) errors.standardPrice = 'Standard price is required';
        if (!data.royaltyPercentage || data.royaltyPercentage <= 0) errors.royaltyPercentage = 'Royalty percentage is required';
        break;
    }
    
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length));
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleStepClick = (stepNumber: number) => {
    if (stepNumber <= currentStep || validateStep(currentStep)) {
      setCurrentStep(stepNumber);
    }
  };

  const getStepStatus = (stepNumber: number) => {
    if (stepNumber < currentStep) return 'completed';
    if (stepNumber === currentStep) return 'current';
    return 'upcoming';
  };

  const getCurrentStepComponent = () => {
    const step = steps.find(s => s.id === currentStep);
    if (!step) return null;

    const Component = step.component;
    const props: any = {
      data,
      onChange: setData
    };

    // Only pass validationErrors to BasicInfoStep
    if (currentStep === 1) {
      props.validationErrors = validationErrors;
    }

    return <Component {...props} />;
  };

  const progress = (currentStep / steps.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">List Your Intellectual Property</h1>
          <p className="text-gray-600">
            Transform your creative work into tokenized IP with global licensing capabilities
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Step {currentStep} of {steps.length}</h2>
              <Badge variant="outline">{Math.round(progress)}% Complete</Badge>
            </div>
            <Progress value={progress} className="mb-4" />
            
            {/* Step Navigation */}
            <div className="flex justify-between items-center">
              {steps.map((step) => {
                const status = getStepStatus(step.id);
                return (
                  <button
                    key={step.id}
                    onClick={() => handleStepClick(step.id)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                      status === 'current' 
                        ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                        : status === 'completed'
                        ? 'bg-green-50 text-green-700 hover:bg-green-100'
                        : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                    }`}
                    disabled={status === 'upcoming' && step.id > currentStep + 1}
                  >
                    {status === '/' || status === 'upcoming' ? <Circle className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />}
                    <span className="hidden md:inline">{step.title}</span>
                    <span className="inline md:hidden">{step.id}</span>
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Step Content */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-6">{steps[currentStep - 1].title}</h2>
            {getCurrentStepComponent()}
          </CardContent>
        </Card>

        {/* Navigation Buttons */}
        <div className="flex justify-between">
          <Button 
            variant="outline" 
            onClick={handlePrevious}
            disabled={currentStep === 1}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Previous
          </Button>
          
          {currentStep < steps.length ? (
            <Button onClick={handleNext}>
              Next
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default IPListingForm;
