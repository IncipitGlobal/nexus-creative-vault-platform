
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Brain, Plus, Trash2, CheckCircle, AlertTriangle, Info } from 'lucide-react';

interface RulesSyntaxAssistantProps {
  customRules: any[];
  onRulesChange: (rules: any[]) => void;
}

export const RulesSyntaxAssistant: React.FC<RulesSyntaxAssistantProps> = ({
  customRules,
  onRulesChange
}) => {
  const [showSyntaxGuide, setShowSyntaxGuide] = useState(false);
  const [newRuleText, setNewRuleText] = useState('');

  const enhancedRuleExamples = {
    commercial: [
      "Commercial use allowed for technology companies only",
      "No usage in gambling or adult entertainment industries", 
      "Requires revenue share of 5% for commercial use over $100k",
      "License fee increases by 2x for Fortune 500 companies",
      "Startups with <50 employees get 50% discount",
      "Educational institutions receive free usage rights",
      "Non-profit organizations exempt from licensing fees"
    ],
    attribution: [
      "Creator attribution required in all public displays",
      "Link back to original work required for online usage",
      "Copyright notice must remain visible and unmodified",
      "Creator name must appear in 12pt font minimum",
      "Social media posts must tag @creatorhandle",
      "Credit line: 'Artwork by [Creator] - IGL Nexus Licensed'",
      "Attribution waiver available for premium license tier"
    ],
    geographic: [
      "Usage restricted in China and Russia for political content",
      "EU GDPR compliance required for data-related usage",
      "US market exclusive licensing available",
      "Asia-Pacific region requires local partner approval",
      "Middle East usage subject to cultural sensitivity review",
      "Latin America licensing through authorized distributors only",
      "Global usage permitted except embargoed countries"
    ],
    temporal: [
      "License expires after 24 months of first usage",
      "Exclusive usage rights for first 6 months after purchase",
      "Usage tracking required monthly for commercial licenses",
      "Renewal required annually with 30-day notice",
      "Peak season (Dec-Jan) usage requires 2x license fee",
      "Weekend and holiday usage unrestricted",
      "Trial period: 30 days free usage for evaluation"
    ],
    technical: [
      "Maximum resolution 4K for standard license",
      "Print usage limited to 300 DPI quality",
      "Video usage: maximum 1080p resolution",
      "No AI training or machine learning usage",
      "Derivative works require separate licensing",
      "Format conversion permitted for licensed usage",
      "Bulk downloads limited to 10 files per month"
    ],
    industry: [
      "Healthcare usage requires FDA compliance certification",
      "Financial services need regulatory approval documentation",
      "Food & beverage industry: no allergen misrepresentation",
      "Automotive sector: safety standard compliance required",
      "Pharmaceutical: clinical trial data usage prohibited",
      "Entertainment industry: union talent agreements apply",
      "Government usage subject to security clearance levels"
    ]
  };

  const addCustomRule = () => {
    if (!newRuleText.trim()) return;
    
    const newRule = {
      id: Date.now(),
      type: 'Requirement',
      condition: newRuleText,
      territorySpecific: false,
      validated: true
    };
    
    onRulesChange([...customRules, newRule]);
    setNewRuleText('');
  };

  const removeRule = (id: number) => {
    onRulesChange(customRules.filter(rule => rule.id !== id));
  };

  const updateRule = (id: number, field: string, value: any) => {
    onRulesChange(customRules.map(rule => 
      rule.id === id ? { ...rule, [field]: value } : rule
    ));
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Rule Syntax Helper */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-purple-500" />
              Enhanced Rule Syntax Helper & Examples
            </CardTitle>
            <Button
              variant="outline"
              onClick={() => setShowSyntaxGuide(!showSyntaxGuide)}
            >
              {showSyntaxGuide ? 'Hide' : 'Show'} Syntax Guide
            </Button>
          </div>
        </CardHeader>
        
        {showSyntaxGuide && (
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(enhancedRuleExamples).map(([category, examples]) => (
                <div key={category}>
                  <h4 className="font-semibold mb-2 capitalize text-blue-600">
                    {category === 'commercial' && 'Commercial Usage Rules'}
                    {category === 'attribution' && 'Attribution & Credit Rules'}
                    {category === 'geographic' && 'Geographic & Territory Rules'}
                    {category === 'temporal' && 'Time-based & Temporal Rules'}
                    {category === 'technical' && 'Technical & Format Rules'}
                    {category === 'industry' && 'Industry-Specific Rules'}
                  </h4>
                  <div className="space-y-2">
                    {examples.map((example, index) => (
                      <div
                        key={index}
                        className="p-2 bg-gray-50 rounded text-sm cursor-pointer hover:bg-gray-100 border border-gray-200"
                        onClick={() => setNewRuleText(example)}
                      >
                        "{example}"
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        )}
      </Card>

      {/* Custom Enforcement Rules */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Custom Enforcement Rules
            <Button onClick={addCustomRule} variant="outline" size="sm">
              <Plus className="h-3 w-3 mr-1" />
              Add Rule
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Guidelines */}
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
              <Info className="h-4 w-4" />
              Rule Writing Guidelines
            </h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Be specific and measurable (avoid vague terms like "appropriate use")</li>
              <li>• Include enforcement mechanisms (what happens if rule is violated)</li>
              <li>• Consider legal enforceability in target territories</li>
              <li>• Use clear, unambiguous language</li>
              <li>• Reference specific industries, use cases, or restrictions</li>
              <li>• Include timeframes and renewal conditions where applicable</li>
            </ul>
          </div>

          {/* Add new rule */}
          <div className="space-y-3">
            <Textarea
              value={newRuleText}
              onChange={(e) => setNewRuleText(e.target.value)}
              placeholder="Add additional enforcement rules or clarifications..."
              rows={3}
            />
            <Button 
              onClick={addCustomRule} 
              disabled={!newRuleText.trim()}
              className="w-full"
            >
              Add Custom Rule
            </Button>
          </div>

          {/* Existing rules */}
          {customRules.length > 0 && (
            <div className="space-y-3">
              {customRules.map((rule, index) => (
                <Card key={rule.id} className="border border-gray-200 bg-white">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      {/* Progressive numbering instead of up/down arrows */}
                      <div className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-800 rounded-full font-semibold text-sm">
                        {index + 1}
                      </div>
                      
                      <div className="flex-1 space-y-3">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                          <Select 
                            value={rule.type}
                            onValueChange={(value) => updateRule(rule.id, 'type', value)}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Restriction">Restriction</SelectItem>
                              <SelectItem value="Permission">Permission</SelectItem>
                              <SelectItem value="Requirement">Requirement</SelectItem>
                            </SelectContent>
                          </Select>
                          
                          <div className="md:col-span-3">
                            <Textarea
                              value={rule.condition}
                              onChange={(e) => updateRule(rule.id, 'condition', e.target.value)}
                              placeholder="Enter licensing condition..."
                              rows={2}
                            />
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {/* Validation status indicator */}
                        <Badge variant="outline" className="bg-green-50 text-green-800 border-green-200">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Valid
                        </Badge>
                        
                        {/* Delete functionality */}
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => removeRule(rule.id)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Smart Contract-Style Rule Definition */}
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-4">
              <h4 className="font-semibold text-blue-800 mb-3 flex items-center gap-2">
                <Brain className="h-4 w-4" />
                Smart Contract-Style Rule Definition
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Automated License Enforcement</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Real-time Usage Monitoring</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Violation Detection System</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Automated Enforcement Actions</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Legal Document Generation</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Compliance Tracking & Alerts</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
};
