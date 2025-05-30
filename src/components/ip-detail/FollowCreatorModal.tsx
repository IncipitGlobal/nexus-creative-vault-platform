
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { 
  Heart, 
  Bell, 
  Star, 
  Users, 
  CheckCircle,
  Plus,
  Settings
} from 'lucide-react';

interface FollowCreatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  creator: {
    name: string;
    avatar: string;
    verified: boolean;
    followers: number;
    totalWorks: number;
  };
  isFollowing: boolean;
  onFollow: () => void;
}

const FollowCreatorModal: React.FC<FollowCreatorModalProps> = ({
  isOpen,
  onClose,
  creator,
  isFollowing,
  onFollow
}) => {
  const [notifications, setNotifications] = useState(true);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleFollow = () => {
    onFollow();
    setShowConfirmation(true);
    setTimeout(() => {
      setShowConfirmation(false);
      onClose();
    }, 2000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center">
            {isFollowing ? 'Following' : 'Follow'} Creator
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          {showConfirmation ? (
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold">Successfully Followed!</h3>
              <p className="text-gray-600">
                You'll now receive updates about {creator.name}'s new releases and activities.
              </p>
            </div>
          ) : (
            <>
              <div className="text-center space-y-4">
                <Avatar className="w-20 h-20 mx-auto">
                  <AvatarImage src={creator.avatar} />
                  <AvatarFallback>{creator.name[0]}</AvatarFallback>
                </Avatar>
                
                <div>
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <h3 className="text-xl font-bold">{creator.name}</h3>
                    {creator.verified && (
                      <CheckCircle className="h-5 w-5 text-blue-500" />
                    )}
                  </div>
                  
                  <div className="flex items-center justify-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{creator.followers.toLocaleString()} followers</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4" />
                      <span>{creator.totalWorks} works</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Bell className="h-5 w-5 text-blue-500" />
                    <div>
                      <h4 className="font-medium">Get Notifications</h4>
                      <p className="text-sm text-gray-600">New releases & updates</p>
                    </div>
                  </div>
                  <Button
                    variant={notifications ? "default" : "outline"}
                    size="sm"
                    onClick={() => setNotifications(!notifications)}
                  >
                    {notifications ? 'On' : 'Off'}
                  </Button>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-sm">
                  <Badge variant="secondary" className="py-2">
                    <Heart className="h-3 w-3 mr-1" />
                    New Releases
                  </Badge>
                  <Badge variant="secondary" className="py-2">
                    <Star className="h-3 w-3 mr-1" />
                    Live Events
                  </Badge>
                  <Badge variant="secondary" className="py-2">
                    <Plus className="h-3 w-3 mr-1" />
                    Collaborations
                  </Badge>
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={onClose} className="flex-1">
                  Cancel
                </Button>
                <Button 
                  onClick={handleFollow} 
                  className={`flex-1 ${
                    isFollowing 
                      ? 'bg-gray-500 hover:bg-gray-600' 
                      : 'bg-blue-500 hover:bg-blue-600'
                  }`}
                >
                  {isFollowing ? (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Unfollow
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4 mr-2" />
                      Follow
                    </>
                  )}
                </Button>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FollowCreatorModal;
