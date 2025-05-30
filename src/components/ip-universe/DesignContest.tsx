
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Palette, 
  Users, 
  Trophy, 
  Upload, 
  Vote, 
  Crown,
  Star
} from 'lucide-react';

interface DesignContestProps {
  contest: {
    id: string;
    title: string;
    description: string;
    prize: string;
    deadline: string;
    submissions: number;
    maxSubmissions: number;
    topDesigns: Array<{
      id: string;
      image: string;
      votes: number;
      designer: string;
    }>;
  };
  onSubmit: (contestId: string) => void;
  onVote: (designId: string) => void;
}

const DesignContest: React.FC<DesignContestProps> = ({ contest, onSubmit, onVote }) => {
  const [selectedDesign, setSelectedDesign] = useState<string | null>(null);
  
  const progressPercentage = (contest.submissions / contest.maxSubmissions) * 100;

  return (
    <Card className="overflow-hidden hover:shadow-xl transition-all duration-300">
      <CardHeader className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <CardTitle className="flex items-center gap-2">
          <Palette className="h-5 w-5" />
          {contest.title}
        </CardTitle>
        <p className="text-purple-100">{contest.description}</p>
      </CardHeader>
      
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-yellow-500" />
              <span className="font-semibold">Prize: {contest.prize}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-blue-500" />
              <span>{contest.submissions} submissions</span>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Contest Progress</span>
                <span>{Math.round(progressPercentage)}%</span>
              </div>
              <Progress value={progressPercentage} className="h-2" />
            </div>
          </div>
          
          <div className="text-center">
            <Badge className="mb-3 bg-red-100 text-red-800">
              Deadline: {contest.deadline}
            </Badge>
            <Button 
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              onClick={() => onSubmit(contest.id)}
            >
              <Upload className="h-4 w-4 mr-2" />
              Submit Your Design
            </Button>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-4 flex items-center gap-2">
            <Crown className="h-4 w-4 text-yellow-500" />
            Top Submissions
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {contest.topDesigns.map((design, index) => (
              <div 
                key={design.id}
                className={`relative cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                  selectedDesign === design.id ? 'ring-2 ring-purple-500' : ''
                }`}
                onClick={() => setSelectedDesign(design.id)}
              >
                <img 
                  src={design.image} 
                  alt={`Design by ${design.designer}`}
                  className="w-full h-32 object-cover rounded-lg"
                />
                {index < 3 && (
                  <Badge className={`absolute top-2 left-2 ${
                    index === 0 ? 'bg-yellow-500' : 
                    index === 1 ? 'bg-gray-400' : 'bg-orange-500'
                  } text-white`}>
                    #{index + 1}
                  </Badge>
                )}
                <div className="absolute bottom-2 left-2 right-2 bg-black/70 text-white p-2 rounded text-xs">
                  <div className="flex justify-between items-center">
                    <span>{design.designer}</span>
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span>{design.votes}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {selectedDesign && (
            <Button 
              className="w-full mt-4 bg-gradient-to-r from-blue-600 to-purple-600"
              onClick={() => onVote(selectedDesign)}
            >
              <Vote className="h-4 w-4 mr-2" />
              Vote for This Design
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default DesignContest;
