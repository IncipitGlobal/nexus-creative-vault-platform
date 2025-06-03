
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Check, Edit, Eye, User, Shield, Settings, DollarSign, Sparkles, AlertTriangle, Download, Copy } from 'lucide-react';
import { MarketplacePreview } from '../MarketplacePreview';
import { toast } from '@/components/ui/sonner';
import { Progress } from '@/components/ui/progress';

interface ReviewStepProps {
  data: any;
  onChange: (data: any) => void;
}

export const ReviewStep: React.FC<ReviewStepProps> = ({ data, onChange }) => {
  const [isTokenizing, setIsTokenizing] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [tokenHash, setTokenHash] = useState('');
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  const [tokenizationProgress, setTokenizationProgress] = useState(0);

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
      title: 'Royalty & Revenue Sharing',
      icon: DollarSign,
      items: [
        { label: 'Royalty Percentage', value: data.royaltyPercentage ? `${data.royaltyPercentage}%` : 'Not set' },
        { label: 'Payment Schedule', value: data.paymentSchedule || 'Not set' },
        { label: 'Minimum Payout', value: data.minimumPayout ? `$${data.minimumPayout}` : 'Not set' },
        { label: 'License Tiers', value: data.licenseTiers?.length > 0 ? `${data.licenseTiers.length} tiers configured` : 'Not configured' },
        { label: 'Monetization Platforms', value: data.monetizationPlatforms?.length > 0 ? `${data.monetizationPlatforms.length} platforms connected` : 'None selected' }
      ]
    },
    {
      title: 'Digital Certificate & Verification',
      icon: Shield,
      items: [
        { label: 'Certificate ID', value: data.certificateId || 'Will be generated' },
        { label: 'Certificate Status', value: data.certificateGenerated ? 'Generated' : 'Pending tokenization' },
        { label: 'IP Certificate Hash', value: data.ipCertificateHash || 'Optional for testing' },
        { label: 'Hash Code', value: data.certificateHash || 'Auto-generated' }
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
      data.royaltyPercentage > 0
    ];
    const completed = required.filter(Boolean).length;
    return { completed, total: required.length };
  };

  const { completed, total } = getCompletionStatus();
  const isComplete = completed === total;

  const handleTokenizeIP = async () => {
    if (!isComplete) {
      toast("⚠️ Incomplete Form", {
        description: "Please complete all required fields before tokenizing.",
        duration: 5000,
      });
      return;
    }

    setIsTokenizing(true);
    setTokenizationProgress(0);
    
    // Show minting process toast
    toast("🚀 Tokenization Process Started", {
      description: "Creating immutable record with advanced cryptographic security...",
      duration: 4000,
    });

    try {
      // Simulate tokenization process with progress updates
      const progressInterval = setInterval(() => {
        setTokenizationProgress(prev => {
          const newProgress = prev + 25;
          if (newProgress >= 100) {
            clearInterval(progressInterval);
          }
          return newProgress > 100 ? 100 : newProgress;
        });
      }, 1000);

      // Wait for the 4-second tokenization process to complete
      await new Promise(resolve => setTimeout(resolve, 4000));
      
      clearInterval(progressInterval);
      setTokenizationProgress(100);
      
      // Generate unique token hash
      const generatedTokenHash = `0x${Math.random().toString(16).substr(2, 64)}`;
      const certificateId = `CERT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      
      setTokenHash(generatedTokenHash);
      
      // Update data with tokenization results
      onChange({
        ...data,
        tokenHash: generatedTokenHash,
        certificateId,
        certificateGenerated: true,
        status: 'tokenized',
        tokenizationDate: new Date().toISOString()
      });

      setIsTokenizing(false);
      setShowSuccessModal(true);

    } catch (error) {
      setIsTokenizing(false);
      toast("❌ Tokenization Failed", {
        description: "Please try again or contact support if the issue persists.",
        duration: 5000,
      });
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast("✅ Copied to clipboard", {
      description: "Token hash copied successfully",
      duration: 2000,
    });
  };

  const downloadCertificate = () => {
    // Simulate certificate download
    const certificateData = {
      certificateId: data.certificateId,
      title: data.title,
      creator: data.creatorName,
      tokenHash: tokenHash,
      generatedAt: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(certificateData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ip-certificate-${data.certificateId}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast("📄 Certificate Downloaded", {
      description: "Digital certificate downloaded successfully",
      duration: 3000,
    });
  };

  return (
    <div className="space-y-6">
      {/* Marketplace Preview */}
      <MarketplacePreview data={data} />

      {/* Enhanced Completion Status */}
      <Card className={`${isComplete ? 'bg-green-50 border-green-200' : 'bg-yellow-50 border-yellow-200'}`}>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-full ${isComplete ? 'bg-green-100' : 'bg-yellow-100'}`}>
              <Check className={`h-6 w-6 ${isComplete ? 'text-green-600' : 'text-yellow-600'}`} />
            </div>
            <div className="flex-1">
              <h3 className={`text-lg font-semibold ${isComplete ? 'text-green-900' : 'text-yellow-900'}`}>
                {isComplete ? 'Ready for Tokenization!' : 'Almost There!'}
              </h3>
              <p className={`${isComplete ? 'text-green-700' : 'text-yellow-700'}`}>
                {completed}/{total} required fields completed
                {!isComplete && ' - Please complete the missing information before tokenizing'}
              </p>
              {isComplete && (
                <div className="mt-2">
                  <Badge className="bg-blue-100 text-blue-800">
                    All Requirements Met - Ready to Tokenize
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
                  <li>Stored in your account</li>
                  <li>Download link on IP detail page</li>
                  <li>Cryptographic verification hash</li>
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

      {/* Tokenization Warning */}
      {isComplete && (
        <Card className="bg-amber-50 border-amber-200">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-6 w-6 text-amber-600 mt-0.5" />
              <div>
                <h4 className="font-semibold text-amber-800 mb-2">Important: Tokenization is Final</h4>
                <p className="text-sm text-amber-700 mb-4">
                  Please verify all licensing and agreement information before proceeding. Once tokenized, your IP content becomes 
                  an immutable record secured with advanced cryptographic protection and cannot be edited.
                </p>
                <ul className="text-sm text-amber-700 space-y-1">
                  <li>• All pricing tiers and territory selections will be locked</li>
                  <li>• Payment methods and royalty percentages become final</li>
                  <li>• Usage rights and licensing terms cannot be modified</li>
                  <li>• Digital certificate will be immediately generated and distributed</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Enhanced Final Actions with Tokenization Flow */}
      <Card className="bg-gray-50">
        <CardContent className="p-6">
          <h4 className="font-semibold mb-3">
            IP Tokenization Process
          </h4>
          
          <div className="space-y-2 text-sm text-gray-600 mb-4">
            <div className="flex items-start gap-2">
              <Check className="h-4 w-4 text-blue-600 mt-0.5" />
              <span>IP tokenized immediately with immutable cryptographic record</span>
            </div>
            <div className="flex items-start gap-2">
              <Check className="h-4 w-4 text-blue-600 mt-0.5" />
              <span>Certificate generated upon successful tokenization</span>
            </div>
            <div className="flex items-start gap-2">
              <Check className="h-4 w-4 text-blue-600 mt-0.5" />
              <span>Automatic email delivery with download links</span>
            </div>
          </div>
          
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1">
              Save as Draft
            </Button>
            <Button 
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg"
              disabled={!isComplete || isTokenizing}
              onClick={handleTokenizeIP}
            >
              {isTokenizing ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Tokenizing...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Tokenize IP License
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tokenization Process Modal */}
      <Dialog open={isTokenizing && !showSuccessModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-blue-600" />
              </div>
              Tokenizing Your IP...
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6">
            <Progress value={tokenizationProgress} className="w-full" />
            
            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-600" />
                <span>Initializing cryptographic protection</span>
              </div>
              {tokenizationProgress >= 25 && (
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-600" />
                  <span>Generating secure token hash</span>
                </div>
              )}
              {tokenizationProgress >= 50 && (
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-600" />
                  <span>Creating ownership certificate</span>
                </div>
              )}
              {tokenizationProgress >= 75 && (
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-600" />
                  <span>Recording transaction in registry</span>
                </div>
              )}
            </div>
            
            <div className="text-center text-gray-600">
              Please do not close this window
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Success Modal */}
      <Dialog open={showSuccessModal} onOpenChange={setShowSuccessModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <Check className="h-5 w-5 text-green-600" />
              </div>
              IP Successfully Tokenized!
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-gray-600">
              Your intellectual property has been permanently secured with advanced cryptographic protection.
            </p>
            
            <div className="bg-gray-100 p-4 rounded-lg">
              <Label className="text-sm font-medium text-gray-700">Token Hash:</Label>
              <div className="flex items-center gap-2 mt-2">
                <div className="bg-white p-2 rounded font-mono text-xs break-all flex-1 border">
                  {tokenHash}
                </div>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => copyToClipboard(tokenHash)}
                >
                  <Copy className="h-3 w-3" />
                </Button>
              </div>
            </div>

            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setShowCertificateModal(true)}
              >
                <Eye className="h-4 w-4 mr-2" />
                View Certificate
              </Button>
              <Button 
                className="flex-1 bg-green-600 hover:bg-green-700"
                onClick={downloadCertificate}
              >
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
            </div>
            
            <Button 
              variant="ghost" 
              className="w-full"
              onClick={() => setShowSuccessModal(false)}
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Certificate Modal */}
      <Dialog open={showCertificateModal} onOpenChange={setShowCertificateModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-blue-600" />
              Digital Certificate of Ownership
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border">
              <div className="text-center mb-4">
                <h3 className="text-xl font-bold text-gray-900">{data.title}</h3>
                <p className="text-gray-600">Created by {data.creatorName}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <strong>Certificate ID:</strong>
                  <p className="font-mono">{data.certificateId}</p>
                </div>
                <div>
                  <strong>Token Hash:</strong>
                  <p className="font-mono text-xs break-all">{tokenHash}</p>
                </div>
                <div>
                  <strong>Royalty Rate:</strong>
                  <p>{data.royaltyPercentage}%</p>
                </div>
                <div>
                  <strong>Generated:</strong>
                  <p>{new Date().toLocaleDateString()}</p>
                </div>
              </div>
            </div>
            
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={downloadCertificate}
              >
                <Download className="h-4 w-4 mr-2" />
                Download PDF
              </Button>
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => copyToClipboard(tokenHash)}
              >
                <Copy className="h-4 w-4 mr-2" />
                Copy Hash
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
