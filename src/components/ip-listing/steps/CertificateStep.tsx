
import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, Calendar, Hash, AlertCircle } from 'lucide-react';

interface CertificateStepProps {
  data: any;
  onChange: (data: any) => void;
}

export const CertificateStep: React.FC<CertificateStepProps> = ({ data, onChange }) => {
  const registrationDate = data.registrationDate?.toLocaleDateString() || new Date().toLocaleDateString();

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'verified':
        return <Badge className="bg-green-100 text-green-800">Verified</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800">Pending Verification</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800">Verification Failed</Badge>;
      default:
        return <Badge variant="outline">Unknown Status</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Certificate Info Card */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-blue-100 rounded-full">
              <Shield className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-blue-900 mb-2">IP Certificate & Verification</h3>
              <p className="text-blue-700">
                Verify your intellectual property ownership with our certification system. 
                This builds trust with buyers and protects your creative rights.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Registration Date */}
      <div>
        <Label className="text-base font-medium flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          Registration Date
        </Label>
        <Input
          value={registrationDate}
          disabled
          className="mt-2 bg-gray-50"
        />
        <p className="text-sm text-gray-500 mt-1">
          Automatically set to today's date when you submit your IP
        </p>
      </div>

      {/* Certificate Hash */}
      <div>
        <Label htmlFor="certificateHash" className="text-base font-medium flex items-center gap-2">
          <Hash className="h-4 w-4" />
          Certificate Hash Code *
        </Label>
        <Input
          id="certificateHash"
          value={data.certificateHash}
          onChange={(e) => onChange({ ...data, certificateHash: e.target.value })}
          placeholder="Enter your certificate hash code"
          className="mt-2 font-mono"
          required
        />
        <Card className="mt-2 bg-amber-50 border-amber-200">
          <CardContent className="p-3">
            <div className="flex gap-2">
              <AlertCircle className="h-4 w-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-amber-800">
                <p className="font-medium mb-1">How to get your certificate hash:</p>
                <ul className="space-y-1 text-xs">
                  <li>1. Upload your work to our blockchain verification system</li>
                  <li>2. Complete the ownership verification process</li>
                  <li>3. Copy the generated hash code and paste it here</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Verification Status */}
      <div>
        <Label className="text-base font-medium">Verification Status</Label>
        <div className="mt-2 p-4 border rounded-lg bg-gray-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Current Status</p>
              <p className="text-sm text-gray-600">Updated by our verification team</p>
            </div>
            {getStatusBadge(data.verificationStatus)}
          </div>
        </div>
        <p className="text-sm text-gray-500 mt-1">
          This status will be updated by our team after reviewing your certificate
        </p>
      </div>

      {/* Benefits of Verification */}
      <Card>
        <CardContent className="p-6">
          <h4 className="font-semibold mb-3">Benefits of IP Verification</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-green-100 rounded">
                <Shield className="h-4 w-4 text-green-600" />
              </div>
              <div>
                <h5 className="font-medium text-sm">Buyer Trust</h5>
                <p className="text-xs text-gray-600">Verified IP gets 3x more views</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-blue-100 rounded">
                <Shield className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <h5 className="font-medium text-sm">Legal Protection</h5>
                <p className="text-xs text-gray-600">Blockchain-verified ownership</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-purple-100 rounded">
                <Shield className="h-4 w-4 text-purple-600" />
              </div>
              <div>
                <h5 className="font-medium text-sm">Premium Placement</h5>
                <p className="text-xs text-gray-600">Higher search rankings</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-orange-100 rounded">
                <Shield className="h-4 w-4 text-orange-600" />
              </div>
              <div>
                <h5 className="font-medium text-sm">Fast Track Support</h5>
                <p className="text-xs text-gray-600">Priority customer service</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
