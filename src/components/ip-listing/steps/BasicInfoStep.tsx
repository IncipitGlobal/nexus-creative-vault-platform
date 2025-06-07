import React from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { X, Plus, Hash, Type, Tag, AlertCircle } from 'lucide-react';

interface BasicInfoStepProps {
  data: any;
  onChange: (data: any) => void;
  validationErrors?: {
    title?: string;
    description?: string;
    primaryCategory?: string;
    heroImage?: string;
  };
}

const availableCategories = [
  '3D Art', 'Abstract', 'Animation', 'Arts & Museums', 'Automotive', 
  'Brand Identity', 'Celebrities & Stars', 'Corporate', 'Cyberpunk', 
  'Design', 'Digital Art', 'Entertainment', 'Fashion', 'Future', 
  'Gaming', 'Home & Decor', 'Illustration', 'Lifestyle', 'Logo Design', 
  'Music', 'Neon', 'NFT', 'Pets', 'Photography', 'Publishing', 
  'Sports', 'Technology', 'Toys & Games', 'Typography', 'UI/UX', 
  'Video', 'Virtual Worlds'
];

const primaryCategories = [
  '3D Art', 'Animation', 'Arts & Museums', 'Automotive', 'Celebrities & Stars',
  'Corporate', 'Design', 'Digital Art', 'Entertainment', 'Fashion', 
  'Gaming', 'Home & Decor', 'Illustration', 'Lifestyle', 'Logo Design', 
  'Music Production', 'NFT', 'Pets', 'Photography', 'Publishing', 
  'Sports', 'Technology', 'Toys & Games', 'UI/UX Design', 'Video Production', 
  'Virtual Worlds'
];

export const BasicInfoStep: React.FC<BasicInfoStepProps> = ({ data, onChange, validationErrors = {} }) => {
  const [newCategory, setNewCategory] = React.useState('');
  const [newKeyword, setNewKeyword] = React.useState('');

  const handleAddCategory = (category: string) => {
    if (category && !data.categories.includes(category)) {
      onChange({
        ...data,
        categories: [...data.categories, category]
      });
    }
    setNewCategory('');
  };

  const handleRemoveCategory = (category: string) => {
    onChange({
      ...data,
      categories: data.categories.filter((c: string) => c !== category)
    });
  };

  const handleAddKeyword = (keyword: string) => {
    if (keyword && !data.keywords.includes(keyword) && data.keywords.length < 10) {
      onChange({
        ...data,
        keywords: [...(data.keywords || []), keyword]
      });
    }
    setNewKeyword('');
  };

  const handleRemoveKeyword = (keyword: string) => {
    onChange({
      ...data,
      keywords: data.keywords.filter((k: string) => k !== keyword)
    });
  };

  const titleLength = data.title?.length || 0;
  const descriptionWords = data.description?.split(' ').filter(word => word.length > 0).length || 0;

  return (
    <div className="space-y-8">
      {/* Upload Guidelines */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-6">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-blue-100 rounded-full">
            <Type className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-blue-900 mb-2">Content Guidelines</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Choose a compelling, descriptive title (max 100 characters) *</li>
              <li>• Write detailed description highlighting unique features (max 500 words) *</li>
              <li>• Select relevant primary category *</li>
              <li>• Upload a high-quality hero image *</li>
              <li>• Add keywords for better search optimization (max 10 tags)</li>
            </ul>
            <div className="mt-3 flex items-center gap-2 text-sm text-red-600">
              <AlertCircle className="h-4 w-4" />
              <span>Fields marked with * are required to proceed</span>
            </div>
          </div>
        </div>
      </div>

      {/* IP Title */}
      <div>
        <Label htmlFor="title" className="text-base font-medium flex items-center gap-2">
          <Type className="h-4 w-4" />
          IP Title *
        </Label>
        <div className="mt-2 space-y-2">
          <Input
            id="title"
            value={data.title}
            onChange={(e) => onChange({ ...data, title: e.target.value })}
            placeholder="Enter a compelling title for your IP"
            maxLength={100}
            required
            className={validationErrors.title ? "border-red-500 focus:border-red-500" : ""}
          />
          <div className="flex justify-between items-center">
            <div className="flex flex-col">
              <p className="text-sm text-gray-500">
                This will be the main headline visible to buyers
              </p>
              {validationErrors.title && (
                <p className="text-sm text-red-600 flex items-center gap-1 mt-1">
                  <AlertCircle className="h-3 w-3" />
                  {validationErrors.title}
                </p>
              )}
            </div>
            <Badge variant={titleLength > 80 ? "destructive" : "secondary"}>
              {titleLength}/100
            </Badge>
          </div>
        </div>
      </div>

      {/* Description */}
      <div>
        <Label htmlFor="description" className="text-base font-medium flex items-center gap-2">
          <Hash className="h-4 w-4" />
          Detailed Description *
        </Label>
        <div className="mt-2 space-y-2">
          <Textarea
            id="description"
            value={data.description}
            onChange={(e) => onChange({ ...data, description: e.target.value })}
            placeholder="Provide a comprehensive description of your intellectual property. Include details about creation process, inspiration, unique features, and potential use cases..."
            rows={8}
            required
            className={validationErrors.description ? "border-red-500 focus:border-red-500" : ""}
          />
          <div className="flex justify-between items-center">
            <div className="flex flex-col">
              <p className="text-sm text-gray-500">
                Include creation process, inspiration, and unique features
              </p>
              {validationErrors.description && (
                <p className="text-sm text-red-600 flex items-center gap-1 mt-1">
                  <AlertCircle className="h-3 w-3" />
                  {validationErrors.description}
                </p>
              )}
            </div>
            <Badge variant={descriptionWords > 450 ? "destructive" : "secondary"}>
              {descriptionWords}/500 words
            </Badge>
          </div>
        </div>
      </div>

      {/* Primary Category */}
      <div>
        <Label className="text-base font-medium">Primary Category *</Label>
        <Select 
          value={data.primaryCategory} 
          onValueChange={(value) => onChange({ ...data, primaryCategory: value })}
        >
          <SelectTrigger className={`mt-2 ${validationErrors.primaryCategory ? "border-red-500 focus:border-red-500" : ""}`}>
            <SelectValue placeholder="Select primary category" />
          </SelectTrigger>
          <SelectContent>
            {primaryCategories.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="flex flex-col">
          <p className="text-sm text-gray-500 mt-1">
            Choose the main category that best describes your IP
          </p>
          {validationErrors.primaryCategory && (
            <p className="text-sm text-red-600 flex items-center gap-1 mt-1">
              <AlertCircle className="h-3 w-3" />
              {validationErrors.primaryCategory}
            </p>
          )}
        </div>
      </div>

      {/* Tags/Categories */}
      <div>
        <Label className="text-base font-medium flex items-center gap-2">
          <Tag className="h-4 w-4" />
          Tags & Categories
        </Label>
        <div className="mt-2 space-y-4">
          {/* Selected Categories */}
          {data.categories.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {data.categories.map((category: string) => (
                <Badge key={category} variant="secondary" className="px-3 py-1 bg-blue-100 text-blue-800">
                  {category}
                  <button
                    onClick={() => handleRemoveCategory(category)}
                    className="ml-2 hover:text-red-500"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}

          {/* Add Categories */}
          <div className="flex flex-wrap gap-2">
            {availableCategories
              .filter(cat => !data.categories.includes(cat))
              .slice(0, 8)
              .map((category) => (
                <Button
                  key={category}
                  variant="outline"
                  size="sm"
                  onClick={() => handleAddCategory(category)}
                  className="text-xs hover:bg-blue-50 hover:border-blue-300"
                >
                  <Plus className="h-3 w-3 mr-1" />
                  {category}
                </Button>
              ))}
          </div>

          {/* Custom Category Input */}
          <div className="flex gap-2">
            <Input
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              placeholder="Add custom category"
              className="flex-1"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddCategory(newCategory);
                }
              }}
            />
            <Button 
              onClick={() => handleAddCategory(newCategory)}
              disabled={!newCategory}
              size="sm"
            >
              Add
            </Button>
          </div>
        </div>
        <p className="text-sm text-gray-500 mt-1">
          Add relevant tags to help buyers discover your IP
        </p>
      </div>

      {/* Keywords for SEO */}
      <div>
        <Label className="text-base font-medium flex items-center gap-2">
          <Hash className="h-4 w-4" />
          SEO Keywords
          <Badge variant="outline">{data.keywords?.length || 0}/10</Badge>
        </Label>
        <div className="mt-2 space-y-4">
          {/* Selected Keywords */}
          {data.keywords?.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {data.keywords.map((keyword: string) => (
                <Badge key={keyword} variant="outline" className="px-3 py-1">
                  #{keyword}
                  <button
                    onClick={() => handleRemoveKeyword(keyword)}
                    className="ml-2 hover:text-red-500"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}

          {/* Add Keywords */}
          <div className="flex gap-2">
            <Input
              value={newKeyword}
              onChange={(e) => setNewKeyword(e.target.value)}
              placeholder="Add search keywords (e.g., futuristic, neon, cyberpunk)"
              className="flex-1"
              disabled={data.keywords?.length >= 10}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddKeyword(newKeyword);
                }
              }}
            />
            <Button 
              onClick={() => handleAddKeyword(newKeyword)}
              disabled={!newKeyword || data.keywords?.length >= 10}
              size="sm"
            >
              Add
            </Button>
          </div>
        </div>
        <p className="text-sm text-gray-500 mt-1">
          Keywords help buyers find your IP through search
        </p>
      </div>
    </div>
  );
};
