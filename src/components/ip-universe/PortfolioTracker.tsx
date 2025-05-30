
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Package, 
  Star,
  Eye,
  Plus
} from 'lucide-react';

interface PortfolioItem {
  id: string;
  name: string;
  type: 'collectible' | 'investment';
  image: string;
  purchasePrice: number;
  currentValue: number;
  change: number;
  rarity?: string;
  return?: string;
}

interface PortfolioTrackerProps {
  items: PortfolioItem[];
  totalValue: number;
  totalReturn: number;
  onAddItem: () => void;
  onViewItem: (id: string) => void;
}

const PortfolioTracker: React.FC<PortfolioTrackerProps> = ({ 
  items, 
  totalValue, 
  totalReturn,
  onAddItem,
  onViewItem 
}) => {
  const [activeTab, setActiveTab] = useState('all');
  
  const filteredItems = items.filter(item => 
    activeTab === 'all' || item.type === activeTab
  );

  const collectibles = items.filter(item => item.type === 'collectible');
  const investments = items.filter(item => item.type === 'investment');

  return (
    <Card className="hover:shadow-xl transition-all duration-300">
      <CardHeader className="bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Portfolio Tracker
          </div>
          <Button 
            variant="secondary" 
            size="sm"
            onClick={onAddItem}
            className="bg-white/20 hover:bg-white/30 text-white border-white/30"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Item
          </Button>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="text-center p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
            <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-green-600">
              ${totalValue.toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">Total Value</div>
          </div>
          
          <div className="text-center p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              {totalReturn >= 0 ? (
                <TrendingUp className="h-8 w-8 text-green-500" />
              ) : (
                <TrendingDown className="h-8 w-8 text-red-500" />
              )}
            </div>
            <div className={`text-2xl font-bold ${
              totalReturn >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {totalReturn >= 0 ? '+' : ''}{totalReturn.toFixed(1)}%
            </div>
            <div className="text-sm text-gray-600">Total Return</div>
          </div>
          
          <div className="text-center p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg">
            <Package className="h-8 w-8 text-orange-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-orange-600">{items.length}</div>
            <div className="text-sm text-gray-600">Items Owned</div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="all">All ({items.length})</TabsTrigger>
            <TabsTrigger value="collectible">Collectibles ({collectibles.length})</TabsTrigger>
            <TabsTrigger value="investment">Investments ({investments.length})</TabsTrigger>
          </TabsList>
          
          <TabsContent value={activeTab} className="mt-4">
            <div className="space-y-4">
              {filteredItems.map((item) => (
                <div 
                  key={item.id}
                  className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                  onClick={() => onViewItem(item.id)}
                >
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  
                  <div className="flex-1">
                    <h4 className="font-semibold">{item.name}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant={item.type === 'collectible' ? 'default' : 'secondary'}>
                        {item.type}
                      </Badge>
                      {item.rarity && (
                        <Badge className="bg-purple-100 text-purple-800">
                          <Star className="h-3 w-3 mr-1" />
                          {item.rarity}
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="font-semibold">
                      ${item.currentValue.toLocaleString()}
                    </div>
                    <div className={`text-sm flex items-center gap-1 ${
                      item.change >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {item.change >= 0 ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      {item.change >= 0 ? '+' : ''}{item.change.toFixed(1)}%
                    </div>
                  </div>
                  
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default PortfolioTracker;
