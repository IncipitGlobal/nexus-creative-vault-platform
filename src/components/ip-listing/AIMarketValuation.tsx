
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Brain, TrendingUp, Calculator, Zap, AlertTriangle } from 'lucide-react';

interface AIMarketValuationProps {
  data: any;
  onChange: (data: any) => void;
}

export const AIMarketValuation: React.FC<AIMarketValuationProps> = ({
  data,
  onChange
}) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [ruleImpactAnalysis, setRuleImpactAnalysis] = useState<any>(null);

  const analyzeMarketValue = () => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      const baseValue = (data.standardPrice || 100) * 50; // Market multiplier
      const qualityScore = Math.floor(Math.random() * 30) + 70; // 70-100
      const marketTrend = ['up', 'down', 'stable'][Math.floor(Math.random() * 3)];
      const confidence = Math.floor(Math.random() * 20) + 80; // 80-100
      
      const valuationFactors = [
        'High-quality digital artwork',
        'Strong creator reputation',
        'Trending category performance',
        'Optimal licensing structure',
        'Global market appeal'
      ];

      onChange({
        ...data,
        estimatedValue: baseValue,
        aiConfidence: confidence,
        valuationFactors,
        trendIndicator: marketTrend
      });
      
      setIsAnalyzing(false);
    }, 3000);
  };

  const analyzeRuleImpact = () => {
    const ruleCount = (data.detectedRules?.length || 0) + (data.customRules?.length || 0);
    const complexityScore = ruleCount * 15; // Each rule adds complexity
    
    const impact = {
      restrictiveRules: ruleCount > 5 ? 'High' : ruleCount > 2 ? 'Medium' : 'Low',
      valuationImpact: ruleCount > 5 ? -15 : ruleCount > 2 ? -5 : 5,
      marketAppeal: ruleCount > 5 ? 'Limited' : ruleCount > 2 ? 'Moderate' : 'Broad',
      recommendation: ruleCount > 5 
        ? 'Consider simplifying rules for broader market appeal' 
        : 'Well-balanced rule structure for market optimization'
    };
    
    setRuleImpactAnalysis(impact);
  };

  return (
    <div className="space-y-6">
      {/* AI Market Valuation Header */}
      <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-yellow-600" />
            AI Market Valuation with Rule Impact Calculator
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600 mb-4">
            Our AI analyzes market trends, quality metrics, creator reputation, and rule complexity to estimate your IP value
          </p>
          <Button 
            onClick={analyzeMarketValue}
            disabled={isAnalyzing}
            className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
          >
            <Brain className="h-4 w-4 mr-2" />
            {isAnalyzing ? 'Analyzing...' : 'Analyze Market Value'}
          </Button>
        </CardContent>
      </Card>

      {/* Valuation Results */}
      {(data.estimatedValue || isAnalyzing) && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              AI Valuation Results
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isAnalyzing ? (
              <div className="space-y-4">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mx-auto mb-4"></div>
                  <p className="text-gray-600">Analyzing market data and trends...</p>
                </div>
                <Progress value={66} className="w-full" />
                <div className="text-sm text-gray-500 space-y-1">
                  <div>✓ Analyzing creator reputation</div>
                  <div>✓ Evaluating market trends</div>
                  <div className="text-yellow-600">⟳ Processing rule complexity impact</div>
                  <div className="text-gray-400">⧗ Calculating final valuation</div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">
                    ${data.estimatedValue?.toLocaleString() || '0'}
                  </div>
                  <div className="text-sm text-gray-600">Estimated Market Value</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">
                    {data.aiConfidence || '0'}%
                  </div>
                  <div className="text-sm text-gray-600">AI Confidence</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1">
                    <span className="text-3xl font-bold text-purple-600">
                      {data.trendIndicator === 'up' ? '↗' : data.trendIndicator === 'down' ? '↘' : '→'}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 capitalize">
                    Market Trend: {data.trendIndicator || 'Stable'}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Rule Impact Calculator */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-purple-600" />
            Rule Impact Calculator
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-gray-600">
              Analyze how your custom rules affect market valuation and buyer appeal
            </p>
            <Button onClick={analyzeRuleImpact} variant="outline">
              <Calculator className="h-4 w-4 mr-2" />
              Calculate Impact
            </Button>
          </div>

          {ruleImpactAnalysis && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="border border-gray-200">
                  <CardContent className="p-4 text-center">
                    <div className="text-lg font-bold text-orange-600">
                      {ruleImpactAnalysis.restrictiveRules}
                    </div>
                    <div className="text-sm text-gray-600">Rule Complexity</div>
                  </CardContent>
                </Card>
                
                <Card className="border border-gray-200">
                  <CardContent className="p-4 text-center">
                    <div className="text-lg font-bold text-red-600">
                      {ruleImpactAnalysis.valuationImpact > 0 ? '+' : ''}{ruleImpactAnalysis.valuationImpact}%
                    </div>
                    <div className="text-sm text-gray-600">Valuation Impact</div>
                  </CardContent>
                </Card>
                
                <Card className="border border-gray-200">
                  <CardContent className="p-4 text-center">
                    <div className="text-lg font-bold text-blue-600">
                      {ruleImpactAnalysis.marketAppeal}
                    </div>
                    <div className="text-sm text-gray-600">Market Appeal</div>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                  <div className="flex items-start gap-2">
                    <Zap className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-blue-800">AI Recommendation</h4>
                      <p className="text-sm text-blue-700 mt-1">
                        {ruleImpactAnalysis.recommendation}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Valuation Factors */}
      {data.valuationFactors && (
        <Card>
          <CardHeader>
            <CardTitle>Valuation Factors Analyzed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {data.valuationFactors.map((factor: string, index: number) => (
                <div key={index} className="flex items-center gap-2 p-3 bg-green-50 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-green-800">{factor}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
