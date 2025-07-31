import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { 
  MessageCircle, 
  Send, 
  DollarSign,
  Clock,
  CheckCircle,
  XCircle,
  TrendingUp,
  AlertCircle
} from 'lucide-react';

interface Offer {
  id: string;
  amount: number;
  message: string;
  timestamp: string;
  status: 'pending' | 'accepted' | 'rejected' | 'countered';
  fromBuyer: boolean;
  terms?: string;
}

interface NegotiationPanelProps {
  ipTitle: string;
  basePrice: number;
  currentOffers: Offer[];
  onSubmitOffer: (amount: number, message: string, terms?: string) => void;
  onAcceptOffer: (offerId: string) => void;
  onRejectOffer: (offerId: string) => void;
}

const NegotiationPanel: React.FC<NegotiationPanelProps> = ({
  ipTitle,
  basePrice,
  currentOffers,
  onSubmitOffer,
  onAcceptOffer,
  onRejectOffer
}) => {
  const [offerAmount, setOfferAmount] = useState('');
  const [offerMessage, setOfferMessage] = useState('');
  const [offerTerms, setOfferTerms] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmitOffer = async () => {
    if (!offerAmount || !offerMessage) return;
    
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
    
    onSubmitOffer(
      parseFloat(offerAmount),
      offerMessage,
      offerTerms || undefined
    );
    
    setOfferAmount('');
    setOfferMessage('');
    setOfferTerms('');
    setIsSubmitting(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'accepted':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'rejected':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'countered':
        return <TrendingUp className="h-4 w-4 text-blue-500" />;
      default:
        return <Clock className="h-4 w-4 text-yellow-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'accepted':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'countered':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle className="flex items-center">
          <MessageCircle className="h-5 w-5 mr-2" />
          Negotiation & Offers
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Current Price Info */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Listed Price</span>
            <div className="text-2xl font-bold text-green-600">${basePrice.toLocaleString()}</div>
          </div>
          <div className="flex items-center text-sm text-gray-500">
            <AlertCircle className="h-4 w-4 mr-1" />
            Open to negotiation • Best offers considered
          </div>
        </div>

        {/* Make Offer Form */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Make an Offer</h3>
          
          <div>
            <label className="text-sm font-medium mb-2 block">Offer Amount ($)</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                type="number"
                placeholder="Enter your offer amount"
                value={offerAmount}
                onChange={(e) => setOfferAmount(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Message to Creator</label>
            <Textarea
              placeholder="Explain your offer, intended use, or any special terms..."
              value={offerMessage}
              onChange={(e) => setOfferMessage(e.target.value)}
              rows={3}
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Special Terms (Optional)</label>
            <Textarea
              placeholder="Any specific licensing terms or conditions..."
              value={offerTerms}
              onChange={(e) => setOfferTerms(e.target.value)}
              rows={2}
            />
          </div>

          <Button 
            onClick={handleSubmitOffer}
            disabled={!offerAmount || !offerMessage || isSubmitting}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            {isSubmitting ? (
              <>
                <Clock className="h-4 w-4 mr-2 animate-spin" />
                Submitting Offer...
              </>
            ) : (
              <>
                <Send className="h-4 w-4 mr-2" />
                Submit Offer
              </>
            )}
          </Button>
        </div>

        {/* Offer History */}
        {currentOffers.length > 0 && (
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Offer History</h3>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {currentOffers.map((offer) => (
                <div 
                  key={offer.id}
                  className="border rounded-lg p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>
                          {offer.fromBuyer ? 'B' : 'S'}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-sm">
                          {offer.fromBuyer ? 'Your Offer' : 'Creator Counter-Offer'}
                        </div>
                        <div className="text-xs text-gray-500">{offer.timestamp}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={getStatusColor(offer.status)}>
                        {getStatusIcon(offer.status)}
                        {offer.status.charAt(0).toUpperCase() + offer.status.slice(1)}
                      </Badge>
                      <div className="text-lg font-bold text-green-600">
                        ${offer.amount.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-700">{offer.message}</p>
                  
                  {offer.terms && (
                    <div className="bg-gray-50 p-2 rounded text-xs">
                      <strong>Terms:</strong> {offer.terms}
                    </div>
                  )}

                  {offer.status === 'pending' && !offer.fromBuyer && (
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => onAcceptOffer(offer.id)}
                        className="text-green-600 border-green-200 hover:bg-green-50"
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Accept
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => onRejectOffer(offer.id)}
                        className="text-red-600 border-red-200 hover:bg-red-50"
                      >
                        <XCircle className="h-4 w-4 mr-1" />
                        Decline
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tips */}
        <div className="bg-blue-50 p-4 rounded-lg">
          <h4 className="font-medium text-blue-900 mb-2">💡 Negotiation Tips</h4>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Be clear about your intended use case</li>
            <li>• Consider volume licensing for better rates</li>
            <li>• Mention your timeline and project scope</li>
            <li>• Be respectful and professional in your communication</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default NegotiationPanel;