import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { QrCode, Download, Shield, Calendar, Hash, User, FileText } from 'lucide-react';
import { CertificatePreviewModal } from './CertificatePreviewModal';

interface DigitalCertificatePreviewProps {
  data: any;
}

export const DigitalCertificatePreview: React.FC<DigitalCertificatePreviewProps> = ({ data }) => {
  const certificateId = data.certificateId || `CERT-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`;
  const currentDate = new Date().toLocaleDateString();
  const hashCode = data.certificateHash || `0x${Math.random().toString(16).substr(2, 40)}`;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-blue-600" />
          Digital Certificate of Ownership Preview
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Certificate Preview */}
        <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 p-8 rounded-lg border-2 border-blue-200 relative overflow-hidden">
          {/* Watermark */}
          <div className="absolute inset-0 opacity-5">
            <div className="text-6xl font-bold text-blue-600 transform rotate-45 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              IGL NEXUS
            </div>
          </div>
          
          {/* Header */}
          <div className="text-center mb-8 relative z-10">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-3 bg-blue-100 rounded-full">
                <Shield className="h-8 w-8 text-blue-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-blue-800">Digital Certificate of Ownership</h2>
                <p className="text-blue-600">IGL Nexus Global Registry</p>
              </div>
            </div>
            <Badge className="bg-blue-100 text-blue-800 border-blue-300">
              Cryptographically Secured • Legally Enforceable
            </Badge>
          </div>

          {/* Certificate Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
            {/* Left Column */}
            <div className="space-y-4">
              <div className="bg-white/80 p-4 rounded-lg border border-blue-200">
                <div className="flex items-center gap-2 mb-2">
                  <User className="h-4 w-4 text-blue-600" />
                  <Label className="font-semibold text-blue-800">IP Owner Information</Label>
                </div>
                <div className="space-y-2 text-sm">
                  <div><strong>Name:</strong> {data.creatorName || 'Alex Chen'}</div>
                  <div><strong>Specialization:</strong> {data.specialization || 'Digital Artist'}</div>
                  <div><strong>Location:</strong> {data.location || 'San Francisco, CA'}</div>
                </div>
              </div>

              <div className="bg-white/80 p-4 rounded-lg border border-blue-200">
                <div className="flex items-center gap-2 mb-2">
                  <FileText className="h-4 w-4 text-blue-600" />
                  <Label className="font-semibold text-blue-800">IP Details</Label>
                </div>
                <div className="space-y-2 text-sm">
                  <div><strong>Title:</strong> {data.title || 'Your IP Title'}</div>
                  <div><strong>Category:</strong> {data.primaryCategory || 'Digital Art'}</div>
                  <div><strong>Tokenization:</strong> {data.enableTokenization ? 'Enabled' : 'Disabled'}</div>
                </div>
              </div>

              <div className="bg-white/80 p-4 rounded-lg border border-blue-200">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="h-4 w-4 text-blue-600" />
                  <Label className="font-semibold text-blue-800">Certificate Data</Label>
                </div>
                <div className="space-y-2 text-sm">
                  <div><strong>Issue Date:</strong> {currentDate}</div>
                  <div><strong>Certificate ID:</strong> {certificateId}</div>
                  <div><strong>Global License:</strong> {data.territorySettings?.globalLicense !== false ? 'Yes' : 'Restricted'}</div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              <div className="bg-white/80 p-4 rounded-lg border border-blue-200">
                <div className="flex items-center gap-2 mb-2">
                  <Hash className="h-4 w-4 text-blue-600" />
                  <Label className="font-semibold text-blue-800">Verification</Label>
                </div>
                <div className="space-y-2 text-sm">
                  <div><strong>Hash Code:</strong></div>
                  <div className="font-mono text-xs bg-gray-100 p-2 rounded break-all">
                    {hashCode}
                  </div>
                  <div><strong>Status:</strong> 
                    <Badge className="ml-2 bg-green-100 text-green-800">Verified</Badge>
                  </div>
                </div>
              </div>

              <div className="bg-white/80 p-4 rounded-lg border border-blue-200">
                <div className="flex items-center gap-2 mb-2">
                  <QrCode className="h-4 w-4 text-blue-600" />
                  <Label className="font-semibold text-blue-800">QR Verification</Label>
                </div>
                <div className="flex items-center justify-center">
                  <div className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center">
                    <QrCode className="h-12 w-12 text-gray-400" />
                  </div>
                </div>
                <p className="text-xs text-center mt-2 text-gray-600">
                  Scan to verify authenticity
                </p>
              </div>

              <div className="bg-white/80 p-4 rounded-lg border border-blue-200">
                <div className="space-y-2 text-sm">
                  <div><strong>Payment Method:</strong> {data.paymentMethod || 'Stripe'}</div>
                  <div><strong>Royalty Rate:</strong> {data.royaltyPercentage || 10}%</div>
                  <div><strong>Rule Enforcement:</strong> {data.autoRuleCheckingEnabled ? 'Active' : 'Disabled'}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-8 pt-6 border-t border-blue-200 relative z-10">
            <p className="text-sm text-blue-600 mb-2">
              This certificate is issued by IGL Nexus Global Registry with advanced cryptographic security and is legally enforceable worldwide.
            </p>
            <p className="text-xs text-gray-500">
              Certificate authenticity can be verified at verify.iglnexus.com using the certificate ID above.
            </p>
          </div>
        </div>

        {/* Certificate Actions */}
        <div className="flex gap-3 mt-6">
          <Button 
            className="flex-1 bg-blue-600 hover:bg-blue-700"
            disabled={!data.certificateGenerated}
          >
            <Download className="h-4 w-4 mr-2" />
            Download PDF Certificate
          </Button>
          <CertificatePreviewModal data={data}>
            <Button variant="outline" className="flex-1">
              <FileText className="h-4 w-4 mr-2" />
              Preview Full Certificate
            </Button>
          </CertificatePreviewModal>
        </div>

        {!data.certificateGenerated && (
          <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-sm text-amber-800">
              <strong>Note:</strong> Certificate will be automatically generated and emailed to you upon tokenization and approval.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
