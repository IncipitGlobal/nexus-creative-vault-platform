
import React from 'react';
import { 
  Sidebar, 
  SidebarContent, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuItem, 
  SidebarMenuButton 
} from '@/components/ui/sidebar';
import { Badge } from '@/components/ui/badge';
import { 
  Type, 
  Image, 
  User, 
  Shield, 
  DollarSign, 
  FileText, 
  Check,
  Clock,
  AlertCircle
} from 'lucide-react';

interface IPListingSidebarProps {
  currentStep: number;
  onStepChange: (step: number) => void;
  validationErrors: any;
  formData: any;
}

const steps = [
  { 
    id: 0, 
    title: 'Basic Information', 
    icon: Type, 
    description: 'Title, description, categories',
    required: true
  },
  { 
    id: 1, 
    title: 'Media Assets', 
    icon: Image, 
    description: 'Hero image, gallery images',
    required: true
  },
  { 
    id: 2, 
    title: 'IP Owner Profile', 
    icon: User, 
    description: 'Profile and social links',
    required: false
  },
  { 
    id: 3, 
    title: 'Tokenization & Licensing', 
    icon: Shield, 
    description: 'Blockchain and legal settings',
    required: false
  },
  { 
    id: 4, 
    title: 'Dynamic Pricing', 
    icon: DollarSign, 
    description: 'Pricing and territory settings',
    required: false
  },
  { 
    id: 5, 
    title: 'Review & Certificate', 
    icon: FileText, 
    description: 'Final review and generation',
    required: false
  }
];

export const IPListingSidebar: React.FC<IPListingSidebarProps> = ({ 
  currentStep, 
  onStepChange, 
  validationErrors,
  formData 
}) => {
  const getStepStatus = (stepId: number) => {
    if (stepId < currentStep) return 'completed';
    if (stepId === currentStep) return 'current';
    return 'pending';
  };

  const hasValidationErrors = (stepId: number) => {
    if (stepId === 0) {
      return !!(validationErrors.title || validationErrors.description || validationErrors.primaryCategory);
    }
    if (stepId === 1) {
      return !!validationErrors.heroImage;
    }
    return false;
  };

  const getStepIcon = (step: any, status: string) => {
    if (status === 'completed') return Check;
    if (status === 'current' && hasValidationErrors(step.id)) return AlertCircle;
    if (status === 'current') return Clock;
    return step.icon;
  };

  const getStepClasses = (step: any, status: string) => {
    const baseClasses = "w-full justify-start h-auto p-4 text-left";
    
    if (status === 'completed') {
      return `${baseClasses} bg-green-50 hover:bg-green-100 border border-green-200 text-green-800`;
    }
    
    if (status === 'current') {
      if (hasValidationErrors(step.id)) {
        return `${baseClasses} bg-red-50 hover:bg-red-100 border border-red-200 text-red-800`;
      }
      return `${baseClasses} bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-800`;
    }
    
    return `${baseClasses} hover:bg-gray-50 text-gray-600 border border-transparent`;
  };

  return (
    <Sidebar className="w-80 border-r">
      <SidebarHeader className="border-b p-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Shield className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h2 className="font-bold text-lg">Create IP Listing</h2>
            <p className="text-sm text-gray-600">Step {currentStep + 1} of {steps.length}</p>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent className="p-4">
        <SidebarMenu className="space-y-2">
          {steps.map((step) => {
            const status = getStepStatus(step.id);
            const StepIcon = getStepIcon(step, status);
            const isClickable = step.id <= currentStep;
            
            return (
              <SidebarMenuItem key={step.id}>
                <SidebarMenuButton 
                  className={getStepClasses(step, status)}
                  onClick={() => isClickable && onStepChange(step.id)}
                  disabled={!isClickable}
                >
                  <div className="flex items-start gap-3 w-full">
                    <div className="flex-shrink-0 mt-0.5">
                      <StepIcon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-sm">{step.title}</span>
                        {step.required && (
                          <Badge variant="destructive" className="text-xs px-1.5 py-0.5">
                            Required
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs opacity-80">{step.description}</p>
                      {status === 'current' && hasValidationErrors(step.id) && (
                        <p className="text-xs text-red-600 mt-1">
                          Please complete required fields
                        </p>
                      )}
                    </div>
                  </div>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>

        {/* Progress Summary */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="font-medium text-sm mb-3">Progress Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Completed Steps:</span>
              <span className="font-medium">{currentStep}/{steps.length}</span>
            </div>
            <div className="flex justify-between">
              <span>Progress:</span>
              <span className="font-medium">{Math.round((currentStep / steps.length) * 100)}%</span>
            </div>
            {Object.keys(validationErrors).length > 0 && (
              <div className="flex items-center gap-2 text-red-600 mt-2">
                <AlertCircle className="h-4 w-4" />
                <span>Validation errors present</span>
              </div>
            )}
          </div>
        </div>
      </SidebarContent>
    </Sidebar>
  );
};
