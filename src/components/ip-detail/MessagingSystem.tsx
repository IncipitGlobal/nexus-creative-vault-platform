import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  MessageCircle, 
  Send, 
  Paperclip, 
  Smile,
  MoreVertical,
  Check,
  CheckCheck,
  Clock,
  Phone,
  Video
} from 'lucide-react';

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  timestamp: string;
  isRead: boolean;
  messageType: 'text' | 'file' | 'offer' | 'system';
  attachments?: Array<{
    name: string;
    type: string;
    url: string;
  }>;
}

interface MessagingSystemProps {
  creatorId: string;
  creatorName: string;
  creatorAvatar: string;
  currentUserId: string;
  ipTitle: string;
}

const MessagingSystem: React.FC<MessagingSystemProps> = ({
  creatorId,
  creatorName,
  creatorAvatar,
  currentUserId,
  ipTitle
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      senderId: creatorId,
      senderName: creatorName,
      senderAvatar: creatorAvatar,
      content: `Hi! Thanks for your interest in "${ipTitle}". I'm happy to answer any questions you might have about the licensing or usage rights.`,
      timestamp: '2024-01-15 10:30 AM',
      isRead: true,
      messageType: 'text'
    },
    {
      id: '2',
      senderId: currentUserId,
      senderName: 'You',
      senderAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100',
      content: 'Hello! I\'m interested in using this for a gaming project. Could you tell me more about the commercial licensing terms?',
      timestamp: '2024-01-15 10:35 AM',
      isRead: true,
      messageType: 'text'
    },
    {
      id: '3',
      senderId: creatorId,
      senderName: creatorName,
      senderAvatar: creatorAvatar,
      content: 'Absolutely! The extended license would be perfect for gaming projects. It includes full commercial rights, resale permissions, and supports unlimited distribution. I can also provide the source files in various formats.',
      timestamp: '2024-01-15 10:42 AM',
      isRead: true,
      messageType: 'text'
    },
    {
      id: '4',
      senderId: creatorId,
      senderName: creatorName,
      senderAvatar: creatorAvatar,
      content: 'I\'ve also attached some additional sample files that might be useful for your project.',
      timestamp: '2024-01-15 10:43 AM',
      isRead: false,
      messageType: 'file',
      attachments: [
        { name: 'additional_samples.zip', type: 'zip', url: '#' },
        { name: 'license_agreement.pdf', type: 'pdf', url: '#' }
      ]
    }
  ]);

  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const message: Message = {
      id: Date.now().toString(),
      senderId: currentUserId,
      senderName: 'You',
      senderAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100',
      content: newMessage,
      timestamp: new Date().toLocaleString(),
      isRead: false,
      messageType: 'text'
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');

    // Simulate creator typing and response
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const response: Message = {
        id: (Date.now() + 1).toString(),
        senderId: creatorId,
        senderName: creatorName,
        senderAvatar: creatorAvatar,
        content: 'Thanks for your message! Let me get back to you with more details shortly.',
        timestamp: new Date().toLocaleString(),
        isRead: false,
        messageType: 'text'
      };
      setMessages(prev => [...prev, response]);
    }, 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const getMessageStatus = (message: Message) => {
    if (message.senderId === currentUserId) {
      return message.isRead ? (
        <CheckCheck className="h-3 w-3 text-blue-500" />
      ) : (
        <Check className="h-3 w-3 text-gray-400" />
      );
    }
    return null;
  };

  return (
    <Card className="animate-fade-in h-96 flex flex-col">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center">
            <MessageCircle className="h-5 w-5 mr-2" />
            Chat with Creator
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline">
              <Phone className="h-4 w-4" />
            </Button>
            <Button size="sm" variant="outline">
              <Video className="h-4 w-4" />
            </Button>
            <Button size="sm" variant="outline">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </CardTitle>
        
        {/* Creator Info */}
        <div className="flex items-center space-x-3 pt-2 border-t">
          <Avatar className="h-8 w-8">
            <AvatarImage src={creatorAvatar} />
            <AvatarFallback>{creatorName.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <span className="font-medium text-sm">{creatorName}</span>
              <Badge className="bg-green-100 text-green-800 text-xs">Online</Badge>
            </div>
            <div className="text-xs text-gray-500">Usually responds within 1 hour</div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-4 pt-0">
        {/* Messages */}
        <ScrollArea className="flex-1 mb-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.senderId === currentUserId ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex max-w-[80%] ${message.senderId === currentUserId ? 'flex-row-reverse' : 'flex-row'}`}>
                  <Avatar className="h-6 w-6 mx-2">
                    <AvatarImage src={message.senderAvatar} />
                    <AvatarFallback>{message.senderName.charAt(0)}</AvatarFallback>
                  </Avatar>
                  
                  <div className={`space-y-1 ${message.senderId === currentUserId ? 'items-end' : 'items-start'} flex flex-col`}>
                    <div
                      className={`rounded-lg px-3 py-2 ${
                        message.senderId === currentUserId
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                      
                      {message.attachments && (
                        <div className="mt-2 space-y-1">
                          {message.attachments.map((attachment, index) => (
                            <div key={index} className="flex items-center space-x-2 p-2 bg-white/10 rounded">
                              <Paperclip className="h-3 w-3" />
                              <span className="text-xs">{attachment.name}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    <div className={`flex items-center space-x-1 text-xs text-gray-500 ${message.senderId === currentUserId ? 'flex-row-reverse space-x-reverse' : ''}`}>
                      <span>{message.timestamp}</span>
                      {getMessageStatus(message)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-center space-x-2">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={creatorAvatar} />
                    <AvatarFallback>{creatorName.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="bg-gray-100 rounded-lg px-3 py-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        {/* Message Input */}
        <div className="flex items-center space-x-2">
          <Button size="sm" variant="outline">
            <Paperclip className="h-4 w-4" />
          </Button>
          <Button size="sm" variant="outline">
            <Smile className="h-4 w-4" />
          </Button>
          <Input
            placeholder="Type your message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1"
          />
          <Button 
            onClick={handleSendMessage}
            disabled={!newMessage.trim()}
            className="bg-blue-600 hover:bg-blue-700"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-2 mt-2">
          <Button size="sm" variant="outline" className="text-xs h-6">
            Ask about licensing
          </Button>
          <Button size="sm" variant="outline" className="text-xs h-6">
            Request custom work
          </Button>
          <Button size="sm" variant="outline" className="text-xs h-6">
            Schedule call
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default MessagingSystem;