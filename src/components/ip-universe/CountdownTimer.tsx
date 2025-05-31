
import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Zap, Flame } from 'lucide-react';

interface CountdownTimerProps {
  title: string;
  endTime: Date;
  image: string;
  urgencyLevel: 'low' | 'medium' | 'high';
  onTimeUp: () => void;
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({ 
  title, 
  endTime, 
  image, 
  urgencyLevel,
  onTimeUp 
}) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = endTime.getTime() - now;

      if (distance < 0) {
        onTimeUp();
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [endTime, onTimeUp]);

  const getUrgencyStyles = () => {
    switch (urgencyLevel) {
      case 'high':
        return {
          bg: 'bg-gradient-to-r from-red-500 to-pink-500',
          icon: Flame,
          pulse: 'animate-pulse'
        };
      case 'medium':
        return {
          bg: 'bg-gradient-to-r from-orange-500 to-yellow-500',
          icon: Zap,
          pulse: ''
        };
      default:
        return {
          bg: 'bg-gradient-to-r from-blue-500 to-green-500',
          icon: Clock,
          pulse: ''
        };
    }
  };

  const urgencyConfig = getUrgencyStyles();
  const IconComponent = urgencyConfig.icon;

  return (
    <Card className={`overflow-hidden hover:shadow-xl transition-all duration-300 ${urgencyConfig.pulse}`}>
      <div className="relative">
        <img src={image} alt={title} className="w-full h-48 object-cover" />
        <div className={`absolute inset-0 ${urgencyConfig.bg} opacity-20`} />
        <Badge className={`absolute top-4 right-4 ${urgencyConfig.bg} text-white`}>
          <IconComponent className="h-3 w-3 mr-1" />
          {urgencyLevel.toUpperCase()} PRIORITY
        </Badge>
      </div>
      <CardContent className="p-4">
        <h3 className="font-bold text-lg mb-4">{title}</h3>
        <div className="grid grid-cols-4 gap-2 text-center">
          <div className={`p-2 rounded-lg ${urgencyConfig.bg} text-white`}>
            <div className="text-2xl font-bold">{timeLeft.days}</div>
            <div className="text-xs">DAYS</div>
          </div>
          <div className={`p-2 rounded-lg ${urgencyConfig.bg} text-white`}>
            <div className="text-2xl font-bold">{timeLeft.hours}</div>
            <div className="text-xs">HRS</div>
          </div>
          <div className={`p-2 rounded-lg ${urgencyConfig.bg} text-white`}>
            <div className="text-2xl font-bold">{timeLeft.minutes}</div>
            <div className="text-xs">MIN</div>
          </div>
          <div className={`p-2 rounded-lg ${urgencyConfig.bg} text-white`}>
            <div className="text-2xl font-bold">{timeLeft.seconds}</div>
            <div className="text-xs">SEC</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CountdownTimer;
