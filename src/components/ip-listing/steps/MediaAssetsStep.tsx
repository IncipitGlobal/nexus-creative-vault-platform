
import React, { useRef } from 'react';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Upload, X, Eye, Image as ImageIcon, AlertCircle } from 'lucide-react';

interface MediaAssetsStepProps {
  data: any;
  onChange: (data: any) => void;
  validationErrors?: {
    heroImage?: string;
  };
}

export const MediaAssetsStep: React.FC<MediaAssetsStepProps> = ({ data, onChange, validationErrors = {} }) => {
  const heroImageRef = useRef<HTMLInputElement>(null);
  const galleryImagesRef = useRef<HTMLInputElement>(null);

  const handleHeroImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onChange({ ...data, heroImage: file });
    }
  };

  const handleGalleryUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    onChange({ ...data, galleryImages: [...data.galleryImages, ...files] });
  };

  const removeGalleryImage = (index: number) => {
    const newImages = data.galleryImages.filter((_: any, i: number) => i !== index);
    onChange({ ...data, galleryImages: newImages });
  };

  const removeHeroImage = () => {
    onChange({ ...data, heroImage: null });
    if (heroImageRef.current) {
      heroImageRef.current.value = '';
    }
  };

  return (
    <div className="space-y-8">
      {/* Upload Guidelines */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <h4 className="font-semibold text-blue-900 mb-2">Image Upload Guidelines</h4>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Hero image: Minimum 1200x800px, maximum 10MB *</li>
            <li>• Gallery images: Minimum 800x600px, maximum 5MB each</li>
            <li>• Supported formats: JPG, PNG, WebP</li>
            <li>• High-quality images improve conversion rates</li>
          </ul>
          <div className="mt-3 flex items-center gap-2 text-sm text-red-600">
            <AlertCircle className="h-4 w-4" />
            <span>Hero image is required to proceed</span>
          </div>
        </CardContent>
      </Card>

      {/* Hero Image */}
      <div>
        <Label className="text-base font-medium">Hero Image *</Label>
        <p className="text-sm text-gray-500 mb-3">
          This will be the main image displayed on your IP listing
        </p>

        {data.heroImage ? (
          <Card className="relative">
            <CardContent className="p-0">
              <div className="relative">
                <img
                  src={URL.createObjectURL(data.heroImage)}
                  alt="Hero preview"
                  className="w-full h-64 object-cover rounded-lg"
                />
                <div className="absolute top-2 right-2 flex gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => window.open(URL.createObjectURL(data.heroImage), '_blank')}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={removeHeroImage}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <Badge className="absolute bottom-2 left-2 bg-black/75 text-white">
                  Hero Image
                </Badge>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div>
            <div
              onClick={() => heroImageRef.current?.click()}
              className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                validationErrors.heroImage 
                  ? "border-red-300 bg-red-50 hover:border-red-500" 
                  : "border-gray-300 hover:border-blue-500 hover:bg-blue-50"
              }`}
            >
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h4 className="text-lg font-medium text-gray-900 mb-2">Upload Hero Image</h4>
              <p className="text-gray-500">Click to browse or drag and drop</p>
            </div>
            {validationErrors.heroImage && (
              <p className="text-sm text-red-600 flex items-center gap-1 mt-2">
                <AlertCircle className="h-3 w-3" />
                {validationErrors.heroImage}
              </p>
            )}
          </div>
        )}

        <input
          ref={heroImageRef}
          type="file"
          accept="image/*"
          onChange={handleHeroImageUpload}
          className="hidden"
        />
      </div>

      {/* Gallery Images */}
      <div>
        <Label className="text-base font-medium">Gallery Images</Label>
        <p className="text-sm text-gray-500 mb-3">
          Add additional images to showcase your IP from different angles
        </p>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-4">
          {data.galleryImages.map((image: File, index: number) => (
            <Card key={index} className="relative group">
              <CardContent className="p-0">
                <img
                  src={URL.createObjectURL(image)}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-32 object-cover rounded-lg"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => window.open(URL.createObjectURL(image), '_blank')}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => removeGalleryImage(index)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {/* Add More Button */}
          <div
            onClick={() => galleryImagesRef.current?.click()}
            className="border-2 border-dashed border-gray-300 rounded-lg h-32 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors"
          >
            <ImageIcon className="h-8 w-8 text-gray-400 mb-2" />
            <span className="text-sm text-gray-500">Add Images</span>
          </div>
        </div>

        <input
          ref={galleryImagesRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleGalleryUpload}
          className="hidden"
        />

        {/* Preview Section */}
        <Card className="bg-gray-50">
          <CardContent className="p-4">
            <h4 className="font-semibold mb-2">Frontend Preview</h4>
            <p className="text-sm text-gray-600 mb-3">
              This is how your images will appear in the marketplace
            </p>
            <div className="bg-white p-4 rounded-lg border">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  {data.heroImage ? (
                    <img
                      src={URL.createObjectURL(data.heroImage)}
                      alt="Preview"
                      className="w-full h-40 object-cover rounded"
                    />
                  ) : (
                    <div className="w-full h-40 bg-gray-200 rounded flex items-center justify-center">
                      <span className="text-gray-500">Hero Image Preview</span>
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {data.galleryImages.slice(0, 4).map((image: File, index: number) => (
                    <img
                      key={index}
                      src={URL.createObjectURL(image)}
                      alt={`Preview ${index}`}
                      className="w-full h-20 object-cover rounded"
                    />
                  ))}
                  {Array.from({ length: Math.max(0, 4 - data.galleryImages.length) }).map((_, index) => (
                    <div
                      key={index}
                      className="w-full h-20 bg-gray-200 rounded flex items-center justify-center"
                    >
                      <span className="text-xs text-gray-500">Gallery {index + data.galleryImages.length + 1}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
