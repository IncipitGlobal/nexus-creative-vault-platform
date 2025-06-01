import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Brain, Plus, Trash2, Check, AlertTriangle } from 'lucide-react';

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

  const ruleExamples = {
    commercial: [
      "Commercial use allowed for technology companies only",
      "No usage in gambling or adult entertainment industries",
      "Requires revenue share of 5% for commercial use over $100k"
    ],
    attribution: [
      "Creator attribution required in all public displays",
      "Link back to original work required for online usage",
      "Copyright notice must remain visible and unmodified"
    ],
    geographic: [
      "Usage restricted in China and Russia for political content",
      "EU GDPR compliance required for data-related usage",
      "US market exclusive licensing available"
    ],
    temporal: [
      "License expires after 24 months of first usage",
      "Exclusive usage rights for first 6 months after purchase",
      "Usage tracking required monthly for commercial licenses"
    ]
  };

  const addCustomRule = () => {
    if (!newRuleText.trim()) return;
    
    const newRule = {
      id: Date.now(),
      type: 'Requirement',
      condition: newRuleText,
      priority: customRules.length + 1,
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
      {/* Rule Syntax Helper */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-purple-500" />
              Rule Syntax Helper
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
              {Object.entries(ruleExamples).map(([category, examples]) => (
                <div key={category}>
                  <h4 className="font-semibold mb-2 capitalize text-blue-600">
                    {category} Restrictions
                  </h4>
                  <div className="space-y-2">
                    {examples.map((example, index) => (
                      <div
                        key={index}
                        className="p-2 bg-gray-50 rounded text-sm cursor-pointer hover:bg-gray-100"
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
              {customRules.map((rule) => (
                <Card key={rule.id} className="border border-gray-200">
                  <CardContent className="p-4">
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
                      
                      <div className="md:col-span-2">
                        <Textarea
                          value={rule.condition}
                          onChange={(e) => updateRule(rule.id, 'condition', e.target.value)}
                          placeholder="Enter licensing condition..."
                          rows={2}
                        />
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Input
                          type="number"
                          value={rule.priority}
                          onChange={(e) => updateRule(rule.id, 'priority', Number(e.target.value))}
                          placeholder="Priority"
                          className="w-20"
                        />
                        <Badge variant="outline" className="bg-green-50 text-green-800">
                          <Check className="h-3 w-3 mr-1" />
                          Valid
                        </Badge>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => removeRule(rule.id)}
                          className="text-red-600"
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
                    <Check className="h-4 w-4 text-green-500" />
                    <span>Automated License Enforcement</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-green-500" />
                    <span>Real-time Usage Monitoring</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-green-500" />
                    <span>Violation Detection System</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-green-500" />
                    <span>Automated Enforcement Actions</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-green-500" />
                    <span>Legal Document Generation</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-green-500" />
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
