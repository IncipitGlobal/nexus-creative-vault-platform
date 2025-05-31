
import React from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { X, Plus } from 'lucide-react';

interface BasicInfoStepProps {
  data: any;
  onChange: (data: any) => void;
}

const availableCategories = [
  'Digital Art', 'Cyberpunk', 'Neon', 'Gaming', 'Future', 'Abstract',
  'Photography', 'Illustration', 'Logo Design', 'UI/UX', 'Animation',
  'Music', 'Video', 'NFT', 'Brand Identity', 'Typography'
];

const primaryCategories = [
  'Digital Art', 'Photography', 'Illustration', 'Logo Design', 
  'UI/UX Design', 'Animation', 'Music', 'Video Production', 'NFT'
];

export const BasicInfoStep: React.FC<BasicInfoStepProps> = ({ data, onChange }) => {
  const [newCategory, setNewCategory] = React.useState('');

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

  return (
    <div className="space-y-6">
      {/* IP Title */}
      <div>
        <Label htmlFor="title" className="text-base font-medium">
          IP Title *
        </Label>
        <Input
          id="title"
          value={data.title}
          onChange={(e) => onChange({ ...data, title: e.target.value })}
          placeholder="Enter a compelling title for your IP"
          className="mt-2"
          required
        />
        <p className="text-sm text-gray-500 mt-1">
          This will be the main headline visible to buyers
        </p>
      </div>

      {/* Description */}
      <div>
        <Label htmlFor="description" className="text-base font-medium">
          Detailed Description *
        </Label>
        <Textarea
          id="description"
          value={data.description}
          onChange={(e) => onChange({ ...data, description: e.target.value })}
          placeholder="Provide a comprehensive description of your intellectual property..."
          rows={6}
          className="mt-2"
          required
        />
        <p className="text-sm text-gray-500 mt-1">
          Include details about creation process, inspiration, and unique features
        </p>
      </div>

      {/* Primary Category */}
      <div>
        <Label className="text-base font-medium">Primary Category *</Label>
        <Select 
          value={data.primaryCategory} 
          onValueChange={(value) => onChange({ ...data, primaryCategory: value })}
        >
          <SelectTrigger className="mt-2">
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
        <p className="text-sm text-gray-500 mt-1">
          Choose the main category that best describes your IP
        </p>
      </div>

      {/* Tags/Categories */}
      <div>
        <Label className="text-base font-medium">Tags & Categories</Label>
        <div className="mt-2 space-y-3">
          {/* Selected Categories */}
          {data.categories.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {data.categories.map((category: string) => (
                <Badge key={category} variant="secondary" className="px-3 py-1">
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
              .slice(0, 10)
              .map((category) => (
                <Button
                  key={category}
                  variant="outline"
                  size="sm"
                  onClick={() => handleAddCategory(category)}
                  className="text-xs"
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
    </div>
  );
};
