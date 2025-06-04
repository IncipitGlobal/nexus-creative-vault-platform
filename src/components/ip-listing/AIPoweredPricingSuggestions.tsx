
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Zap, Calculator, Info, TrendingUp, AlertTriangle,
  CheckCircle, Globe, Brain, Sparkles
} from 'lucide-react';

interface AIPoweredPricingSuggestionsProps {
  data: any;
  onChange: (data: any) => void;
}

export const AIPoweredPricingSuggestions: React.FC<AIPoweredPricingSuggestionsProps> = ({ data, onChange }) => {
  const [pricingSuggestions, setPricingSuggestions] = useState(data.pricingSuggestions || []);
  const [ruleImpactAnalysis, setRuleImpactAnalysis] = useState(data.ruleImpactAnalysis || null);

  const generatePricingSuggestions = () => {
    // Mock AI-generated pricing suggestions for different countries
    const suggestions = [
      {
        country: 'Australia',
        adjustment: -11,
        confidence: 90,
        reasoning: "Based on Australia's market conditions and IP protection laws",
        marketStrength: 'strong',
        ipProtection: 'excellent'
      },
      {
        country: 'Chile',
        adjustment: +12,
        confidence: 93,
        reasoning: "Based on Chile's market conditions and IP protection laws",
        marketStrength: 'emerging',
        ipProtection: 'good'
      },
      {
        country: 'Denmark',
        adjustment: +9,
        confidence: 85,
        reasoning: "Based on Denmark's market conditions and IP protection laws",
        marketStrength: 'strong',
        ipProtection: 'excellent'
      },
      {
        country: 'Austria',
        adjustment: +1,
        confidence: 79,
        reasoning: "Based on Austria's market conditions and IP protection laws",
        marketStrength: 'stable',
        ipProtection: 'very good'
      },
      {
        country: 'Bulgaria',
        adjustment: +8,
        confidence: 96,
        reasoning: "Based on Bulgaria's market conditions and IP protection laws",
        marketStrength: 'developing',
        ipProtection: 'good'
      },
      {
        country: 'Colombia',
        adjustment: +4,
        confidence: 74,
        reasoning: "Based on Colombia's market conditions and IP protection laws",
        marketStrength: 'emerging',
        ipProtection: 'moderate'
      }
    ];

    setPricingSuggestions(suggestions);
    onChange({ ...data, pricingSuggestions: suggestions });
  };

  const calculateRuleImpact = () => {
    const impact = {
      ruleComplexity: 'Medium',
      marketAppeal: 'Broad',
      valuationImpact: '+5%',
      explanation: 'This price reflects IP type × licensing rules × market impact.',
      factors: [
        'AI-calculated tax regime burden',
        'IP enforcement strength analysis',
        'Creative market value assessment',
        'Buyer access and demand metrics'
      ]
    };

    setRuleImpactAnalysis(impact);
    onChange({ ...data, ruleImpactAnalysis: impact });
  };

  useEffect(() => {
    if (data.territorySettings?.selectedCountries?.length > 0 && pricingSuggestions.length === 0) {
      generatePricingSuggestions();
    }
  }, [data.territorySettings?.selectedCountries]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="h-5 w-5 text-blue-500" />
          AI-Powered Pricing Suggestions
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* AI Activation Banner */}
        <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="h-5 w-5 text-blue-600" />
            <h4 className="font-semibold text-blue-800">💡 AI Valuation activated.</h4>
          </div>
          <p className="text-sm text-blue-700">
            Adjustments calculated based on IP category, region's economic outlook, legal risks, and buyer demand.
          </p>
        </div>

        {/* Generate Suggestions Button */}
        {pricingSuggestions.length === 0 && (
          <div className="text-center py-6">
            <Button 
              onClick={generatePricingSuggestions}
              className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
              disabled={!data.territorySettings?.selectedCountries?.length}
            >
              <Brain className="h-4 w-4 mr-2" />
              Generate AI Pricing Suggestions
            </Button>
            {!data.territorySettings?.selectedCountries?.length && (
              <p className="text-sm text-gray-500 mt-2">
                Please select countries in Territory Selection first
              </p>
            )}
          </div>
        )}

        {/* Country Pricing Suggestions */}
        {pricingSuggestions.length > 0 && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pricingSuggestions.map((suggestion: any, index: number) => (
                <Card key={index} className="border border-gray-200 hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-lg">{suggestion.country}</h4>
                      <Badge 
                        className={`${
                          suggestion.adjustment > 0 
                            ? 'bg-black text-white' 
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        <Zap className="h-3 w-3 mr-1" />
                        {suggestion.adjustment > 0 ? '+' : ''}{suggestion.adjustment}%
                      </Badge>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-3">
                      {suggestion.reasoning}
                    </p>
                    
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">
                        Confidence: {suggestion.confidence}%
                      </span>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {suggestion.marketStrength}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {suggestion.ipProtection}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Rule Impacts Calculator */}
            <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
              <CardContent className="p-6">
                <div className="flex items-start gap-3 mb-4">
                  <Calculator className="h-6 w-6 text-purple-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-purple-800 mb-1 flex items-center gap-2">
                      Rule Impacts Calculator
                      <Info className="h-4 w-4 text-purple-600 cursor-help" />
                    </h4>
                  </div>
                </div>

                {!ruleImpactAnalysis ? (
                  <Button 
                    onClick={calculateRuleImpact}
                    variant="outline"
                    className="w-full border-purple-300 text-purple-700 hover:bg-purple-100"
                  >
                    <Calculator className="h-4 w-4 mr-2" />
                    Calculate Rule Impact Analysis
                  </Button>
                ) : (
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-purple-600">
                          {ruleImpactAnalysis.ruleComplexity}
                        </div>
                        <div className="text-sm text-gray-600">Rule Complexity</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-green-600">
                          {ruleImpactAnalysis.marketAppeal}
                        </div>
                        <div className="text-sm text-gray-600">Market Appeal</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-blue-600">
                          {ruleImpactAnalysis.valuationImpact}
                        </div>
                        <div className="text-sm text-gray-600">Valuation Impact</div>
                      </div>
                    </div>

                    <div className="p-4 bg-white rounded-lg border border-purple-200">
                      <p className="text-sm text-gray-700 mb-3 text-center">
                        {ruleImpactAnalysis.explanation}
                      </p>
                      
                      <div className="space-y-2">
                        {ruleImpactAnalysis.factors.map((factor: string, index: number) => (
                          <div key={index} className="flex items-center gap-2 text-sm">
                            <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                            <span className="text-gray-600">{factor}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* AI Insights Summary */}
        {pricingSuggestions.length > 0 && (
          <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="h-5 w-5 text-green-600" />
                <h4 className="font-semibold text-green-800">AI Pricing Insights</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-green-600" />
                  <span>Market-optimized pricing</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-green-600" />
                  <span>Regional compliance factors</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Risk-adjusted valuations</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
};
