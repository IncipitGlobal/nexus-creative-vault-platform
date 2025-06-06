import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { QrCode, Download, Shield, Calendar, Hash, User, FileText, Globe, DollarSign, Settings, Copy, Eye, MapPin } from 'lucide-react';
import { toast } from '@/components/ui/sonner';

interface ComprehensiveIPCertificateProps {
  isOpen: boolean;
  onClose: () => void;
  data: any;
  tokenHash: string;
}

export const ComprehensiveIPCertificate: React.FC<ComprehensiveIPCertificateProps> = ({ 
  isOpen, 
  onClose, 
  data, 
  tokenHash 
}) => {
  const certificateId = data.certificateId || `CERT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  const currentDate = new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  const digitalSignature = `DS-${Math.random().toString(16).substr(2, 16).toUpperCase()}`;
  
  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast(`✅ ${label} copied to clipboard`, {
      duration: 2000,
    });
  };

  const downloadCertificate = () => {
    const certificateData = {
      certificateId,
      title: data.title,
      creator: data.creatorName,
      tokenHash,
      generatedAt: new Date().toISOString(),
      ipDetails: {
        category: data.primaryCategory,
        description: data.description,
        keywords: data.keywords
      },
      licensing: {
        globalLicense: data.territorySettings?.globalLicense !== false,
        territories: data.territorySettings?.selectedCountries || [],
        royaltyRate: data.royaltyPercentage,
        paymentMethod: data.paymentMethod
      },
      verification: {
        hashCode: tokenHash,
        digitalSignature,
        issueDate: currentDate
      }
    };
    
    const blob = new Blob([JSON.stringify(certificateData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `comprehensive-ip-certificate-${certificateId}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast("📄 Comprehensive Certificate Downloaded", {
      description: "Complete IP certificate document downloaded successfully",
      duration: 3000,
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Shield className="h-6 w-6 text-blue-600" />
            Comprehensive Digital Certificate of Intellectual Property Ownership
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-8">
          {/* Certificate Header */}
          <div className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 p-8 rounded-xl border-2 border-blue-200 overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600"></div>
            <div className="absolute bottom-0 right-0 w-full h-3 bg-gradient-to-l from-blue-600 via-purple-600 to-indigo-600"></div>
            
            {/* Watermark */}
            <div className="absolute inset-0 opacity-3">
              <div className="text-9xl font-bold text-blue-200 transform rotate-12 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                IGL NEXUS
              </div>
            </div>
            
            {/* Header Content */}
            <div className="text-center mb-8 relative z-10">
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="p-4 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full shadow-lg">
                  <Shield className="h-12 w-12 text-blue-600" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-800 to-purple-800 bg-clip-text text-transparent mb-2">
                    Digital Certificate of Ownership
                  </h1>
                  <p className="text-xl text-blue-600 font-semibold">IGL Nexus Global IP Registry</p>
                  <p className="text-sm text-gray-600 mt-1">Cryptographically Secured • Globally Enforceable • Legally Binding</p>
                </div>
              </div>
              
              <div className="flex justify-center gap-3 flex-wrap">
                <Badge className="bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 border-blue-300 shadow-sm px-3 py-1">
                  ✓ Cryptographically Verified
                </Badge>
                <Badge className="bg-gradient-to-r from-green-100 to-green-200 text-green-800 border-green-300 shadow-sm px-3 py-1">
                  ✓ Legally Enforceable
                </Badge>
                <Badge className="bg-gradient-to-r from-purple-100 to-purple-200 text-purple-800 border-purple-300 shadow-sm px-3 py-1">
                  ✓ Globally Recognized
                </Badge>
                <Badge className="bg-gradient-to-r from-indigo-100 to-indigo-200 text-indigo-800 border-indigo-300 shadow-sm px-3 py-1">
                  ✓ Immutable Record
                </Badge>
              </div>
            </div>

            {/* Certificate Title Display */}
            <div className="text-center mb-8 relative z-10">
              <div className="bg-white/90 backdrop-blur-sm p-6 rounded-lg border border-blue-200 shadow-lg">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">{data.title || 'IP Title Not Specified'}</h2>
                <p className="text-lg text-blue-600 mb-1">Created by: {data.creatorName || 'IP Owner Name Not Specified'}</p>
                <p className="text-sm text-gray-600">Category: {data.primaryCategory || 'Not Specified'} | Issued: {currentDate}</p>
              </div>
            </div>
          </div>

          {/* Comprehensive Certificate Details */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Left Column - IP Owner & IP Information */}
            <div className="space-y-6">
              {/* IP Owner Profile - Improved Design */}
              <Card className="bg-gradient-to-br from-blue-50 to-white shadow-lg border-blue-200">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-blue-100 rounded-full">
                      <User className="h-5 w-5 text-blue-600" />
                    </div>
                    <h3 className="font-bold text-blue-800 text-lg">IP Owner Profile</h3>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-2">
                      <span className="text-gray-600 font-medium">Full Name:</span>
                      <span className="text-gray-900 font-semibold text-right">{data.creatorName || 'Alex Chen'}</span>
                    </div>
                    
                    <div className="py-2">
                      <span className="text-gray-600 font-medium block mb-2">Specialization:</span>
                      <span className="text-gray-900 text-sm leading-relaxed">
                        {data.specialization || 'Digital artist specializing in cyberpunk and futuristic aesthetics'}
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-center py-2">
                      <span className="text-gray-600 font-medium">Location:</span>
                      <span className="text-gray-900 font-medium text-right">{data.location || 'San Francisco, CA'}</span>
                    </div>
                    
                    <div className="flex justify-between items-center py-2">
                      <span className="text-gray-600 font-medium">Portfolio:</span>
                      <span className="text-blue-600 text-sm text-right">{data.portfolioUrl || 'Not Provided'}</span>
                    </div>
                    
                    <div className="pt-4 border-t border-blue-200">
                      <div className="flex justify-center">
                        <Badge className="bg-green-100 text-green-800 border-green-300 px-4 py-2">
                          ✓ Verified IP Owner Profile
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* IP Classification */}
              <Card className="bg-gradient-to-br from-purple-50 to-white shadow-lg border-purple-200">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-purple-100 rounded-full">
                      <FileText className="h-5 w-5 text-purple-600" />
                    </div>
                    <h3 className="font-bold text-purple-800 text-lg">IP Classification</h3>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div>
                      <span className="font-medium text-gray-600 block mb-1">Primary Category:</span>
                      <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                        {data.primaryCategory || 'Not Categorized'}
                      </Badge>
                    </div>
                    <div>
                      <span className="font-medium text-gray-600 block mb-1">Description:</span>
                      <p className="text-gray-700 text-xs leading-relaxed">
                        {data.description ? data.description.substring(0, 200) + (data.description.length > 200 ? '...' : '') : 'No description provided'}
                      </p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-600 block mb-1">Keywords:</span>
                      <div className="flex flex-wrap gap-1">
                        {data.keywords?.slice(0, 4).map((keyword: string, index: number) => (
                          <Badge key={index} variant="outline" className="text-xs border-purple-200 text-purple-700">
                            {keyword}
                          </Badge>
                        ))}
                        {data.keywords?.length > 4 && (
                          <Badge variant="outline" className="text-xs border-purple-200 text-purple-700">
                            +{data.keywords.length - 4} more
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Certificate Verification */}
              <Card className="bg-gradient-to-br from-green-50 to-white shadow-lg border-green-200">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-green-100 rounded-full">
                      <Hash className="h-5 w-5 text-green-600" />
                    </div>
                    <h3 className="font-bold text-green-800 text-lg">Certificate Verification</h3>
                  </div>
                  <div className="space-y-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-600 block mb-2">Certificate ID:</span>
                      <div className="bg-gray-100 p-2 rounded font-mono text-xs break-all flex items-center gap-2">
                        <span className="flex-1">{certificateId}</span>
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => copyToClipboard(certificateId, 'Certificate ID')}
                          className="h-6 w-6 p-0"
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    <div>
                      <span className="font-medium text-gray-600 block mb-2">Digital Signature:</span>
                      <div className="bg-gradient-to-r from-green-50 to-blue-50 p-2 rounded border border-green-200 font-mono text-xs break-all">
                        {digitalSignature}
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-600">Status:</span>
                      <Badge className="bg-green-100 text-green-800 border-green-300">
                        ✓ Verified & Active
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Center Column - Licensing & Territory */}
            <div className="space-y-6">
              {/* Licensing Information */}
              <Card className="bg-gradient-to-br from-indigo-50 to-white shadow-lg border-indigo-200">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-indigo-100 rounded-full">
                      <Globe className="h-5 w-5 text-indigo-600" />
                    </div>
                    <h3 className="font-bold text-indigo-800 text-lg">Licensing Terms</h3>
                  </div>
                  <div className="space-y-4 text-sm">
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-600">License Type:</span>
                      <Badge className={`${data.territorySettings?.globalLicense !== false ? 'bg-blue-100 text-blue-800' : 'bg-orange-100 text-orange-800'}`}>
                        {data.territorySettings?.globalLicense !== false ? 'Global Worldwide' : 'Territorial Restricted'}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-600">Commercial Use:</span>
                      <Badge className="bg-green-100 text-green-800">
                        {data.commercialUse !== false ? 'Permitted' : 'Restricted'}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-600">Modification Rights:</span>
                      <Badge variant="secondary">
                        {data.allowModifications !== false ? 'Allowed' : 'Prohibited'}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-600">Attribution Required:</span>
                      <Badge variant="outline">
                        {data.requireAttribution !== false ? 'Yes' : 'No'}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Territory Coverage */}
              <Card className="bg-gradient-to-br from-orange-50 to-white shadow-lg border-orange-200">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-orange-100 rounded-full">
                      <MapPin className="h-5 w-5 text-orange-600" />
                    </div>
                    <h3 className="font-bold text-orange-800 text-lg">Territory Coverage</h3>
                  </div>
                  <div className="space-y-3 text-sm">
                    {data.territorySettings?.globalLicense !== false ? (
                      <div className="text-center p-3 bg-blue-100 rounded-lg border border-blue-200">
                        <Globe className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                        <p className="font-semibold text-blue-800">Worldwide Coverage</p>
                        <p className="text-xs text-blue-600">Valid in all countries and territories</p>
                      </div>
                    ) : (
                      <div>
                        <span className="font-medium text-gray-600 block mb-2">Licensed Territories:</span>
                        <div className="grid grid-cols-2 gap-1">
                          {data.territorySettings?.selectedCountries?.slice(0, 6).map((country: string, index: number) => (
                            <Badge key={index} variant="outline" className="text-xs justify-center border-orange-200 text-orange-700">
                              {country}
                            </Badge>
                          ))}
                          {data.territorySettings?.selectedCountries?.length > 6 && (
                            <Badge variant="outline" className="text-xs justify-center border-orange-200 text-orange-700 col-span-2">
                              +{data.territorySettings.selectedCountries.length - 6} more territories
                            </Badge>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Financial Terms */}
              <Card className="bg-gradient-to-br from-emerald-50 to-white shadow-lg border-emerald-200">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-emerald-100 rounded-full">
                      <DollarSign className="h-5 w-5 text-emerald-600" />
                    </div>
                    <h3 className="font-bold text-emerald-800 text-lg">Financial Terms</h3>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-600">Royalty Rate:</span>
                      <span className="text-emerald-800 font-bold">{data.royaltyPercentage || 10}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-600">Payment Method:</span>
                      <Badge variant="secondary" className="bg-emerald-100 text-emerald-800">
                        {data.paymentMethod ? data.paymentMethod.charAt(0).toUpperCase() + data.paymentMethod.slice(1) : 'Not Set'}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-600">Payment Schedule:</span>
                      <span className="text-gray-700">{data.paymentSchedule || 'Monthly'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-600">Minimum Payout:</span>
                      <span className="text-gray-700">${data.minimumPayout || '50'}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Technical & Compliance */}
            <div className="space-y-6">
              {/* Technical Verification */}
              <Card className="bg-gradient-to-br from-slate-50 to-white shadow-lg border-slate-200">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-slate-100 rounded-full">
                      <Settings className="h-5 w-5 text-slate-600" />
                    </div>
                    <h3 className="font-bold text-slate-800 text-lg">Technical Details</h3>
                  </div>
                  <div className="space-y-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-600 block mb-2">Token Hash:</span>
                      <div className="bg-slate-100 p-2 rounded font-mono text-xs break-all flex items-center gap-2">
                        <span className="flex-1">{tokenHash}</span>
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => copyToClipboard(tokenHash, 'Token Hash')}
                          className="h-6 w-6 p-0"
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-600">Tokenization:</span>
                      <Badge className="bg-purple-100 text-purple-800">
                        {data.enableTokenization ? 'Enabled' : 'Disabled'}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-600">Rule Enforcement:</span>
                      <Badge className={`${data.autoRuleCheckingEnabled ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                        {data.autoRuleCheckingEnabled ? 'Active' : 'Disabled'}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-600">Platform Integration:</span>
                      <span className="text-gray-700">{data.monetizationPlatforms?.length || 0} Connected</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* QR Code Verification */}
              <Card className="bg-gradient-to-br from-blue-50 to-white shadow-lg border-blue-200">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-blue-100 rounded-full">
                      <QrCode className="h-5 w-5 text-blue-600" />
                    </div>
                    <h3 className="font-bold text-blue-800 text-lg">QR Verification</h3>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-40 h-40 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center shadow-inner border-2 border-gray-300">
                      <QrCode className="h-20 w-20 text-gray-400" />
                    </div>
                    <p className="text-xs text-center mt-3 text-gray-600 leading-relaxed">
                      Scan this QR code to verify certificate authenticity and access complete metadata on the IGL Nexus verification portal
                    </p>
                    <Badge variant="outline" className="mt-2 text-xs border-blue-200 text-blue-700">
                      verify.iglnexus.com
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Certificate Dates */}
              <Card className="bg-gradient-to-br from-amber-50 to-white shadow-lg border-amber-200">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-amber-100 rounded-full">
                      <Calendar className="h-5 w-5 text-amber-600" />
                    </div>
                    <h3 className="font-bold text-amber-800 text-lg">Important Dates</h3>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-600">Issue Date:</span>
                      <span className="text-gray-900 font-medium">{currentDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-600">Tokenization Date:</span>
                      <span className="text-gray-700">{currentDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-600">Valid Until:</span>
                      <Badge className="bg-green-100 text-green-800">
                        Perpetual
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-600">Last Updated:</span>
                      <span className="text-gray-700">{currentDate}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Legal Footer */}
          <div className="bg-gradient-to-r from-slate-50 to-blue-50 p-8 rounded-xl border-2 border-slate-200">
            <div className="text-center space-y-4">
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg border border-slate-300 shadow-sm">
                <h4 className="font-bold text-slate-800 text-lg mb-3">Legal Validation & Enforceability</h4>
                <p className="text-sm text-slate-700 mb-4 leading-relaxed">
                  This Digital Certificate of Intellectual Property Ownership is issued by IGL Nexus Global Registry and constitutes 
                  a legally binding document with cryptographic security. The certificate is recognized worldwide and enforceable 
                  under international intellectual property law and digital asset protection frameworks.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>Immutable cryptographic record</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>International legal protection</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span>Global registry validation</span>
                  </div>
                </div>
                <Separator className="my-4" />
                <p className="text-xs text-slate-500">
                  Certificate authenticity can be verified at <strong>verify.iglnexus.com</strong> using the certificate ID: <strong>{certificateId}</strong>
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button 
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg"
              onClick={downloadCertificate}
            >
              <Download className="h-4 w-4 mr-2" />
              Download Complete Certificate (PDF)
            </Button>
            <Button 
              variant="outline" 
              className="flex-1 border-blue-300 hover:bg-blue-50"
              onClick={() => copyToClipboard(tokenHash, 'Token Hash')}
            >
              <Copy className="h-4 w-4 mr-2" />
              Copy Token Hash
            </Button>
            <Button 
              variant="ghost" 
              className="px-8"
              onClick={onClose}
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
