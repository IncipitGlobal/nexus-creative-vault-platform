
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Search, 
  Filter, 
  Heart, 
  Eye, 
  Download,
  Star,
  Calendar,
  DollarSign,
  Grid,
  List
} from 'lucide-react';

interface PortfolioItem {
  id: string;
  title: string;
  image: string;
  category: string;
  price: number;
  likes: number;
  views: number;
  downloads: number;
  date: string;
  featured: boolean;
}

interface CreatorPortfolioModalProps {
  isOpen: boolean;
  onClose: () => void;
  creator: {
    name: string;
    totalWorks: number;
  };
}

const CreatorPortfolioModal: React.FC<CreatorPortfolioModalProps> = ({
  isOpen,
  onClose,
  creator
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('recent');

  // Mock portfolio data
  const portfolioItems: PortfolioItem[] = [
    {
      id: '1',
      title: 'Cyber Dreams Collection',
      image: 'https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=400',
      category: 'Digital Art',
      price: 299,
      likes: 1245,
      views: 8900,
      downloads: 156,
      date: '2024-01-15',
      featured: true
    },
    {
      id: '2',
      title: 'Neon Nights Series',
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400',
      category: 'Digital Art',
      price: 199,
      likes: 890,
      views: 5600,
      downloads: 89,
      date: '2024-01-10',
      featured: false
    },
    {
      id: '3',
      title: 'Futuristic Landscapes',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400',
      category: 'Digital Art',
      price: 399,
      likes: 2100,
      views: 12000,
      downloads: 234,
      date: '2024-01-05',
      featured: true
    }
  ];

  const categories = ['all', 'Digital Art', 'Photography', 'Illustrations', 'NFTs'];

  const filteredItems = portfolioItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>{creator.name}'s Portfolio</span>
            <Badge variant="secondary">{creator.totalWorks} works</Badge>
          </DialogTitle>
        </DialogHeader>
        
        <div className="flex-1 overflow-auto">
          {/* Filters and Search */}
          <div className="space-y-4 mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search portfolio..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <div className="flex gap-2">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
              <TabsList className="w-full justify-start">
                {categories.map((category) => (
                  <TabsTrigger key={category} value={category} className="capitalize">
                    {category}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          {/* Portfolio Grid/List */}
          <div className={`${
            viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' 
              : 'space-y-4'
          }`}>
            {filteredItems.map((item) => (
              <div 
                key={item.id}
                className={`group cursor-pointer transition-all duration-300 hover:shadow-lg ${
                  viewMode === 'list' ? 'flex gap-4 p-4 bg-white rounded-lg border' : ''
                }`}
              >
                <div className={`relative ${
                  viewMode === 'list' ? 'w-32 h-24 flex-shrink-0' : 'w-full'
                }`}>
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className={`object-cover rounded-lg group-hover:scale-105 transition-transform duration-300 ${
                      viewMode === 'list' ? 'w-full h-full' : 'w-full h-48'
                    }`}
                  />
                  {item.featured && (
                    <Badge className="absolute top-2 left-2 bg-yellow-500 text-black">
                      <Star className="h-3 w-3 mr-1" />
                      Featured
                    </Badge>
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <Button size="sm" className="bg-white/90 text-black hover:bg-white">
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                  </div>
                </div>
                
                <div className={`${viewMode === 'list' ? 'flex-1' : 'p-4'}`}>
                  <h3 className="font-semibold mb-2 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <Badge variant="outline" className="mb-2">
                    {item.category}
                  </Badge>
                  
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(item.date).toLocaleDateString()}
                    </span>
                    <span className="font-semibold text-green-600">
                      ${item.price}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Heart className="h-3 w-3" />
                      {item.likes.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye className="h-3 w-3" />
                      {item.views.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Download className="h-3 w-3" />
                      {item.downloads}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CreatorPortfolioModal;
