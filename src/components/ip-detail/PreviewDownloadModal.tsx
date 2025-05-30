
import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Download, 
  Eye, 
  Clock, 
  Shield, 
  AlertTriangle,
  CheckCircle,
  X
} from 'lucide-react';

interface PreviewDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  ipTitle: string;
}

const PreviewDownloadModal: React.FC<PreviewDownloadModalProps> = ({
  isOpen,
  onClose,
  ipTitle
}) => {
  const [step, setStep] = useState<'terms' | 'generating' | 'ready' | 'downloading'>('terms');
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
  const [downloadProgress, setDownloadProgress] = useState(0);

  useEffect(() => {
    if (step === 'ready' && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            onClose();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [step, timeLeft, onClose]);

  const handleAcceptTerms = () => {
    setStep('generating');
    // Simulate preview generation
    setTimeout(() => {
      setStep('ready');
    }, 3000);
  };

  const handleDownload = () => {
    setStep('downloading');
    const interval = setInterval(() => {
      setDownloadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          // Simulate download completion
          setTimeout(() => {
            onClose();
            setStep('terms');
            setDownloadProgress(0);
          }, 1000);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Eye className="h-5 w-5" />
            Preview Download
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {step === 'terms' && (
            <>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Download className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">Preview Terms</h3>
                <p className="text-gray-600 text-sm">
                  You're about to download a watermarked preview of "{ipTitle}"
                </p>
              </div>

              <div className="space-y-4">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <h4 className="font-medium text-yellow-800 mb-1">Preview Limitations</h4>
                      <ul className="text-yellow-700 space-y-1">
                        <li>• Watermarked content</li>
                        <li>• Limited resolution (720p max)</li>
                        <li>• 10-minute access window</li>
                        <li>• No commercial use permitted</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Shield className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <h4 className="font-medium text-blue-800 mb-1">What You Get</h4>
                      <ul className="text-blue-700 space-y-1">
                        <li>• Full content preview</li>
                        <li>• Quality assessment</li>
                        <li>• Compatibility check</li>
                        <li>• Usage examples</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={onClose} className="flex-1">
                  Cancel
                </Button>
                <Button onClick={handleAcceptTerms} className="flex-1">
                  Accept & Generate
                </Button>
              </div>
            </>
          )}

          {step === 'generating' && (
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <Clock className="h-8 w-8 text-blue-600 animate-spin" />
              </div>
              <h3 className="font-semibold">Generating Preview</h3>
              <p className="text-gray-600 text-sm">
                Creating your watermarked preview...
              </p>
              <Progress value={66} className="w-full" />
            </div>
          )}

          {step === 'ready' && (
            <>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-semibold mb-2">Preview Ready!</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Your preview is ready for download
                </p>
                
                <Badge className="bg-red-100 text-red-800 animate-pulse">
                  <Clock className="h-3 w-3 mr-1" />
                  Expires in {formatTime(timeLeft)}
                </Badge>
              </div>

              <div className="space-y-3">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">Preview File</span>
                    <Badge variant="outline">Watermarked</Badge>
                  </div>
                  <div className="text-sm text-gray-600">
                    <p>Format: MP4 / 720p</p>
                    <p>Size: ~15 MB</p>
                    <p>Duration: Full content</p>
                  </div>
                </div>

                <Button onClick={handleDownload} className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Download Preview
                </Button>
              </div>
            </>
          )}

          {step === 'downloading' && (
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <Download className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-semibold">Downloading...</h3>
              <div className="space-y-2">
                <Progress value={downloadProgress} className="w-full" />
                <p className="text-sm text-gray-600">{downloadProgress}% complete</p>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PreviewDownloadModal;
