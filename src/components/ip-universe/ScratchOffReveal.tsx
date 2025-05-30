
import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Gift, Sparkles } from 'lucide-react';

interface ScratchOffRevealProps {
  content: {
    title: string;
    description: string;
    reward: string;
    image: string;
  };
  onReveal: () => void;
}

const ScratchOffReveal: React.FC<ScratchOffRevealProps> = ({ content, onReveal }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [scratchPercentage, setScratchPercentage] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Create scratch-off surface
    ctx.fillStyle = '#C0C0C0';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#888';
    ctx.font = '20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Scratch to Reveal!', canvas.width / 2, canvas.height / 2);
  }, []);

  const handleScratch = (e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, 2 * Math.PI);
    ctx.fill();

    // Calculate scratch percentage
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    let transparent = 0;

    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] === 0) transparent++;
    }

    const percentage = (transparent / (pixels.length / 4)) * 100;
    setScratchPercentage(percentage);

    if (percentage > 50 && !isRevealed) {
      setIsRevealed(true);
      onReveal();
    }
  };

  return (
    <Card className="relative overflow-hidden hover:shadow-xl transition-all duration-300">
      <div className="relative">
        <img 
          src={content.image} 
          alt={content.title}
          className="w-full h-48 object-cover"
        />
        <canvas
          ref={canvasRef}
          width={400}
          height={192}
          className={`absolute inset-0 w-full h-full cursor-grab ${isRevealed ? 'opacity-0' : 'opacity-100'} transition-opacity duration-500`}
          onMouseMove={handleScratch}
          onMouseDown={handleScratch}
        />
        {isRevealed && (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-r from-yellow-400 to-orange-500 animate-pulse">
            <Sparkles className="h-8 w-8 text-white" />
          </div>
        )}
      </div>
      <CardContent className="p-4">
        <h3 className="font-bold text-lg mb-2">{content.title}</h3>
        <p className="text-gray-600 mb-3">{content.description}</p>
        {isRevealed && (
          <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white animate-bounce">
            <Gift className="h-4 w-4 mr-1" />
            {content.reward}
          </Badge>
        )}
        <div className="mt-2">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${scratchPercentage}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">{Math.round(scratchPercentage)}% revealed</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default ScratchOffReveal;
