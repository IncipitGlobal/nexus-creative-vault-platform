
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, Circle, Lock, Sparkles } from 'lucide-react';

// Import step components
import { BasicInfoStep } from './steps/BasicInfoStep';
import { MediaAssetsStep } from './steps/MediaAssetsStep';
import { DynamicPricingStep } from './steps/DynamicPricingStep';
import { EnhancedTokenizationStep } from './steps/EnhancedTokenizationStep';
import { AdvancedLicensingStep } from './steps/AdvancedLicensingStep';
import { ReviewStep } from './steps/ReviewStep';

const IPListingForm: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Basic Info
    title: '',
    description: '',
    category: '',
    primaryCategory: '',
    categories: [],
    keywords: [],
    tags: [],
    
    // Media Assets
    primaryImage: null,
    heroImage: null,
    additionalImages: [],
    galleryImages: [],
    documents: [],
    
    // Pricing
    basePrice: 0,
    standardPrice: 0,
    extendedPrice: 0,
    exclusivePrice: 0,
    royaltyPercentage: 10,
    currency: 'USD',
    
    // Usage Rights
    commercialUse: false,
    worldwideLicensing: false,
    
    // Enhanced Tokenization
    enableTokenization: false,
    tokenId: '',
    
    // Form validation
    isValid: false
  });

  const steps = [
    { 
      id: 1, 
      title: 'Basic Information', 
      description: 'IP details and description',
      component: BasicInfoStep,
      status: currentStep > 1 ? 'completed' : currentStep === 1 ? 'current' : 'upcoming'
    },
    { 
      id: 2, 
      title: 'Media Assets', 
      description: 'Images and documentation',
      component: MediaAssetsStep,
      status: currentStep > 2 ? 'completed' : currentStep === 2 ? 'current' : 'upcoming'
    },
    { 
      id: 3, 
      title: 'Dynamic Pricing & Territory', 
      description: 'Pricing strategy and geographic licensing',
      component: DynamicPricingStep,
      status: currentStep > 3 ? 'completed' : currentStep === 3 ? 'current' : 'upcoming'
    },
    { 
      id: 4, 
      title: 'Enhanced Tokenization & Licensing', 
      description: 'Advanced tokenization and licensing rules',
      component: EnhancedTokenizationStep,
      status: currentStep > 4 ? 'completed' : currentStep === 4 ? 'current' : 'upcoming'
    },
    { 
      id: 5, 
      title: 'Advanced Licensing', 
      description: 'Custom conditions and territory management',
      component: AdvancedLicensingStep,
      status: currentStep > 5 ? 'completed' : currentStep === 5 ? 'current' : 'upcoming'
    },
    { 
      id: 6, 
      title: 'Review & Tokenize', 
      description: 'Final review and tokenization',
      component: ReviewStep,
      status: currentStep === 6 ? 'current' : 'upcoming'
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepClick = (stepId: number) => {
    if (stepId <= currentStep || steps[stepId - 1].status === 'completed') {
      setCurrentStep(stepId);
    }
  };

  const updateFormData = (newData: any) => {
    setFormData(prev => ({ ...prev, ...newData }));
  };

  const progress = ((currentStep - 1) / (steps.length - 1)) * 100;
  const CurrentStepComponent = steps[currentStep - 1].component;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            List Your Intellectual Property
          </h1>
          <p className="text-gray-600 text-lg">
            Transform your creative work into a valuable digital asset with our comprehensive listing platform
          </p>
        </div>

        {/* Progress Bar */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Progress</h3>
              <Badge variant="outline" className="text-sm">
                Step {currentStep} of {steps.length}
              </Badge>
            </div>
            <Progress value={progress} className="mb-6" />
            
            {/* Step Indicators */}
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
              {steps.map((step) => (
                <div
                  key={step.id}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    step.status === 'completed'
                      ? 'bg-green-50 border-green-200 text-green-800'
                      : step.status === 'current'
                      ? 'bg-blue-50 border-blue-200 text-blue-800 ring-2 ring-blue-500'
                      : 'bg-gray-50 border-gray-200 text-gray-500'
                  }`}
                  onClick={() => handleStepClick(step.id)}
                >
                  <div className="flex items-center gap-2 mb-2">
                    {step.status === 'completed' ? (
                      <CheckCircle className="h-4 w-4" />
                    ) : step.status === 'current' ? (
                      <Circle className="h-4 w-4 fill-current" />
                    ) : (
                      <Lock className="h-4 w-4" />
                    )}
                    <span className="font-medium text-xs">{step.title}</span>
                  </div>
                  <p className="text-xs opacity-75">{step.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Current Step Content */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              {currentStep === 4 && <Sparkles className="h-6 w-6 text-purple-500" />}
              {steps[currentStep - 1].title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CurrentStepComponent data={formData} onChange={updateFormData} />
          </CardContent>
        </Card>

        {/* Navigation */}
        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-center">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 1}
                className="flex items-center gap-2"
              >
                Previous
              </Button>

              <div className="flex items-center gap-4">
                {currentStep === 6 ? (
                  <Button
                    onClick={() => console.log('Form submitted:', formData)}
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-2 flex items-center gap-2"
                  >
                    <Sparkles className="h-4 w-4" />
                    Tokenize IP License
                  </Button>
                ) : (
                  <Button
                    onClick={handleNext}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2"
                  >
                    Next Step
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
