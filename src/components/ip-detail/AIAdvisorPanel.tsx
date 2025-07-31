import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Brain, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Target,
  DollarSign,
  Clock,
  Zap,
  Lightbulb,
  BarChart3
} from 'lucide-react';

interface AIInsight {
  type: 'price' | 'market' | 'risk' | 'opportunity' | 'timing';
  title: string;
  description: string;
  confidence: number;
  impact: 'high' | 'medium' | 'low';
  actionable: boolean;
}

interface MarketData {
  currentTrend: string;
  demandLevel: number;
  priceVolatility: number;
  competitorAnalysis: string;
  seasonalFactors: string[];
}

interface AIAdvisorPanelProps {
  ipData: any;
  marketData: MarketData;
}

const AIAdvisorPanel: React.FC<AIAdvisorPanelProps> = ({ ipData, marketData }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showDetailedAnalysis, setShowDetailedAnalysis] = useState(false);

  const aiInsights: AIInsight[] = [
    {
      type: 'price',
      title: 'Optimal Price Point',
      description: 'Current pricing is 15% below market average for similar high-quality digital art assets. Consider negotiating within 10-20% of listed price.',
      confidence: 87,
      impact: 'high',
      actionable: true
    },
    {
      type: 'market',
      title: 'Market Demand Strong',
      description: 'Cyberpunk and neon art assets are experiencing 45% higher demand this quarter, driven by gaming and entertainment industries.',
      confidence: 92,
      impact: 'high',
      actionable: false
    },
    {
      type: 'timing',
      title: 'Timing Analysis',
      description: 'Best purchase window is within the next 2 weeks. Price may increase by 8-12% as similar assets are selling quickly.',
      confidence: 78,
      impact: 'medium',
      actionable: true
    },
    {
      type: 'opportunity',
      title: 'Licensing Opportunity',
      description: 'Extended license offers 40% better value for multi-project use. ROI improves significantly for 3+ projects.',
      confidence: 94,
      impact: 'high',
      actionable: true
    },
    {
      type: 'risk',
      title: 'Low Risk Investment',
      description: 'Creator has 98% positive feedback and strong delivery history. Minimal risk of licensing disputes or quality issues.',
      confidence: 96,
      impact: 'low',
      actionable: false
    }
  ];

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'price':
        return <DollarSign className="h-4 w-4" />;
      case 'market':
        return <TrendingUp className="h-4 w-4" />;
      case 'risk':
        return <AlertTriangle className="h-4 w-4" />;
      case 'opportunity':
        return <Target className="h-4 w-4" />;
      case 'timing':
        return <Clock className="h-4 w-4" />;
      default:
        return <Lightbulb className="h-4 w-4" />;
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleDeepAnalysis = async () => {
    setIsAnalyzing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsAnalyzing(false);
    setShowDetailedAnalysis(true);
  };

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Brain className="h-5 w-5 mr-2 text-purple-600" />
          AI Purchase Advisor
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* AI Score */}
        <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white p-4 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center">
              <Zap className="h-5 w-5 mr-2" />
              <span className="font-medium">AI Recommendation Score</span>
            </div>
            <div className="text-2xl font-bold">92/100</div>
          </div>
          <div className="text-sm opacity-90">Strong Buy - High confidence recommendation</div>
          <Progress value={92} className="mt-2 bg-white/20" />
        </div>

        {/* Key Insights */}
        <div className="space-y-3">
          <h3 className="font-semibold flex items-center">
            <Lightbulb className="h-4 w-4 mr-2 text-yellow-500" />
            Key Insights
          </h3>
          
          {aiInsights.slice(0, 3).map((insight, index) => (
            <div key={index} className="border rounded-lg p-3 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {getInsightIcon(insight.type)}
                  <span className="font-medium text-sm">{insight.title}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className={getImpactColor(insight.impact)}>
                    {insight.impact.toUpperCase()}
                  </Badge>
                  <span className="text-xs text-gray-500">{insight.confidence}% confidence</span>
                </div>
              </div>
              <p className="text-sm text-gray-600">{insight.description}</p>
              {insight.actionable && (
                <div className="flex items-center text-xs text-blue-600">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Actionable insight
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Market Analysis */}
        <div className="bg-gray-50 p-4 rounded-lg space-y-3">
          <h4 className="font-medium flex items-center">
            <BarChart3 className="h-4 w-4 mr-2" />
            Market Analysis
          </h4>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-600">Market Trend:</span>
              <div className="font-medium text-green-600">{marketData.currentTrend}</div>
            </div>
            <div>
              <span className="text-gray-600">Demand Level:</span>
              <div className="font-medium">{marketData.demandLevel}% above average</div>
            </div>
            <div>
              <span className="text-gray-600">Price Volatility:</span>
              <div className="font-medium">{marketData.priceVolatility}% (Low)</div>
            </div>
            <div>
              <span className="text-gray-600">Competition:</span>
              <div className="font-medium text-blue-600">Moderate</div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button 
            onClick={handleDeepAnalysis}
            disabled={isAnalyzing}
            variant="outline"
            className="w-full"
          >
            {isAnalyzing ? (
              <>
                <Brain className="h-4 w-4 mr-2 animate-pulse" />
                Analyzing Market Data...
              </>
            ) : (
              <>
                <Brain className="h-4 w-4 mr-2" />
                Get Detailed AI Analysis
              </>
            )}
          </Button>

          <div className="grid grid-cols-2 gap-2">
            <Button size="sm" variant="outline">
              <TrendingUp className="h-4 w-4 mr-1" />
              Price History
            </Button>
            <Button size="sm" variant="outline">
              <Target className="h-4 w-4 mr-1" />
              ROI Calculator
            </Button>
          </div>
        </div>

        {/* Detailed Analysis Results */}
        {showDetailedAnalysis && (
          <div className="border-t pt-4 space-y-3">
            <h4 className="font-medium">Detailed Analysis Results</h4>
            
            <div className="space-y-2">
              {aiInsights.slice(3).map((insight, index) => (
                <div key={index} className="text-sm p-3 bg-blue-50 rounded border-l-4 border-blue-400">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium">{insight.title}</span>
                    <span className="text-xs text-gray-500">{insight.confidence}%</span>
                  </div>
                  <p className="text-gray-600">{insight.description}</p>
                </div>
              ))}
            </div>

            <div className="bg-green-50 p-3 rounded-lg">
              <h5 className="font-medium text-green-800 mb-2">💡 AI Recommendation</h5>
              <p className="text-sm text-green-700">
                This IP asset shows strong investment potential with low risk factors. 
                The extended license option provides the best value for long-term use. 
                Consider making an offer within 10-15% of the listed price for optimal value.
              </p>
            </div>
          </div>
        )}

        {/* Disclaimer */}
        <div className="text-xs text-gray-500 border-t pt-3">
          <AlertTriangle className="h-3 w-3 inline mr-1" />
          AI analysis is based on market data and trends. Always conduct your own research before making investment decisions.
        </div>
      </CardContent>
    </Card>
  );
};

export default AIAdvisorPanel;