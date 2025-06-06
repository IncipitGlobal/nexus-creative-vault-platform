import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { QrCode, Download, Shield, Calendar, Hash, User, FileText, Eye } from 'lucide-react';

interface CertificatePreviewModalProps {
  data: any;
  children?: React.ReactNode;
}

export const CertificatePreviewModal: React.FC<CertificatePreviewModalProps> = ({ 
  data, 
  children 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const certificateId = data.certificateId || `CERT-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`;
  const currentDate = new Date().toLocaleDateString();
  const hashCode = data.certificateHash || `0x${Math.random().toString(16).substr(2, 40)}`;
  const digitalSignature = `DS-${Math.random().toString(16).substr(2, 16).toUpperCase()}`;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children || (
          <Button variant="outline" className="flex items-center gap-2">
            <Eye className="h-4 w-4" />
            Preview Full Certificate
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-blue-600" />
            Digital Certificate of Ownership - Full Preview
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Animated Certificate */}
          <div className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 p-8 rounded-lg border-2 border-blue-200 overflow-hidden animate-fade-in">
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-purple-500"></div>
            <div className="absolute bottom-0 right-0 w-full h-2 bg-gradient-to-l from-blue-500 to-purple-500"></div>
            
            {/* Watermark */}
            <div className="absolute inset-0 opacity-5">
              <div className="text-8xl font-bold text-blue-600 transform rotate-12 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                IGL NEXUS
              </div>
            </div>
            
            {/* Header */}
            <div className="text-center mb-8 relative z-10">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="p-4 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full shadow-lg">
                  <Shield className="h-10 w-10 text-blue-600" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-800 to-purple-800 bg-clip-text text-transparent">
                    Digital Certificate of Ownership
                  </h1>
                  <p className="text-lg text-blue-600 font-medium">IGL Nexus Global Registry</p>
                </div>
              </div>
              <div className="flex justify-center gap-3">
                <Badge className="bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 border-blue-300 shadow-sm">
                  Cryptographically Verified
                </Badge>
                <Badge className="bg-gradient-to-r from-purple-100 to-purple-200 text-purple-800 border-purple-300 shadow-sm">
                  Legally Enforceable
                </Badge>
                <Badge className="bg-gradient-to-r from-green-100 to-green-200 text-green-800 border-green-300 shadow-sm">
                  Globally Recognized
                </Badge>
              </div>
            </div>

            {/* Certificate Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">
              {/* Left Column - IP Owner & IP Info */}
              <div className="space-y-4">
                <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-blue-200">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <User className="h-5 w-5 text-blue-600" />
                      <Label className="font-bold text-blue-800">IP Owner Information</Label>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div><strong>Name:</strong> {data.creatorName || 'Alex Chen'}</div>
                      <div><strong>Specialization:</strong> {data.specialization || 'Digital Artist'}</div>
                      <div><strong>Location:</strong> {data.location || 'San Francisco, CA'}</div>
                      <div><strong>Verification:</strong> 
                        <Badge className="ml-2 bg-green-100 text-green-800">Verified IP Owner</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-blue-200">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <FileText className="h-5 w-5 text-blue-600" />
                      <Label className="font-bold text-blue-800">Intellectual Property</Label>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div><strong>Title:</strong> {data.title || 'Your IP Title'}</div>
                      <div><strong>Category:</strong> {data.primaryCategory || 'Digital Art'}</div>
                      <div><strong>Keywords:</strong> {data.keywords?.join(', ') || 'Creative, Digital, Art'}</div>
                      <div><strong>Tokenization:</strong> 
                        <Badge className="ml-2 bg-purple-100 text-purple-800">
                          {data.enableTokenization ? 'Enabled' : 'Disabled'}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Center Column - Licensing & Territory */}
              <div className="space-y-4">
                <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-blue-200">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Calendar className="h-5 w-5 text-blue-600" />
                      <Label className="font-bold text-blue-800">Certificate Details</Label>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div><strong>Issue Date:</strong> {currentDate}</div>
                      <div><strong>Certificate ID:</strong> {certificateId}</div>
                      <div><strong>Global License:</strong> {data.territorySettings?.globalLicense !== false ? 'Worldwide' : 'Restricted'}</div>
                      <div><strong>Commercial Use:</strong> {data.commercialUse ? 'Permitted' : 'Restricted'}</div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-blue-200">
                  <CardContent className="p-4">
                    <div className="space-y-2 text-sm">
                      <div><strong>Licensing Territories:</strong></div>
                      {data.territorySettings?.globalLicense !== false ? (
                        <Badge className="bg-green-100 text-green-800">Global Worldwide</Badge>
                      ) : (
                        <div className="flex flex-wrap gap-1">
                          {data.territorySettings?.selectedCountries?.slice(0, 3).map((country: string) => (
                            <Badge key={country} variant="secondary" className="text-xs">
                              {country}
                            </Badge>
                          ))}
                          {data.territorySettings?.selectedCountries?.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{data.territorySettings.selectedCountries.length - 3} more
                            </Badge>
                          )}
                        </div>
                      )}
                      <div><strong>Payment Method:</strong> {data.paymentMethod || 'Stripe'}</div>
                      <div><strong>Royalty Rate:</strong> {data.royaltyPercentage || 10}%</div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right Column - Verification & QR */}
              <div className="space-y-4">
                <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-blue-200">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Hash className="h-5 w-5 text-blue-600" />
                      <Label className="font-bold text-blue-800">Cryptographic Verification</Label>
                    </div>
                    <div className="space-y-3 text-sm">
                      <div>
                        <strong>Hash Code:</strong>
                        <div className="font-mono text-xs bg-gray-100 p-2 rounded mt-1 break-all">
                          {hashCode}
                        </div>
                      </div>
                      <div>
                        <strong>Digital Signature:</strong>
                        <div className="font-mono text-xs bg-gradient-to-r from-blue-50 to-purple-50 p-2 rounded mt-1 border border-blue-200">
                          {digitalSignature}
                        </div>
                      </div>
                      <div><strong>Status:</strong> 
                        <Badge className="ml-2 bg-green-100 text-green-800">Verified & Active</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-blue-200">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <QrCode className="h-5 w-5 text-blue-600" />
                      <Label className="font-bold text-blue-800">QR Verification</Label>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="w-32 h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center shadow-inner">
                        <QrCode className="h-16 w-16 text-gray-400" />
                      </div>
                      <p className="text-xs text-center mt-3 text-gray-600">
                        Scan to verify certificate authenticity and access metadata
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Footer */}
            <div className="text-center mt-8 pt-6 border-t-2 border-blue-200 relative z-10">
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-800 font-medium mb-2">
                  This certificate is issued by IGL Nexus Global Registry and is legally enforceable worldwide.
                </p>
                <p className="text-xs text-gray-600 mb-3">
                  Certificate authenticity can be verified at <strong>verify.iglnexus.com</strong> using the certificate ID above.
                </p>
                <div className="flex items-center justify-center gap-4 text-xs text-gray-500">
                  <span>• Immutable Cryptographic Record</span>
                  <span>• Legal Protection</span>
                  <span>• Global Recognition</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button 
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              disabled={!data.certificateGenerated}
            >
              <Download className="h-4 w-4 mr-2" />
              Download High-Quality PDF
            </Button>
            <Button variant="outline" className="flex-1" onClick={() => setIsOpen(false)}>
              Close Preview
            </Button>
          </div>

          {!data.certificateGenerated && (
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <p className="text-sm text-amber-800">
                <strong>Note:</strong> This is a preview. The final certificate will be automatically generated and emailed to you upon IP tokenization.
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
