
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Brain, Plus, Trash2, Check, AlertTriangle, Copy, Lightbulb } from 'lucide-react';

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
      "Requires revenue share of 5% for commercial use over $100k",
      "Commercial licensing limited to startups under 50 employees",
      "Enterprise usage requires separate commercial agreement",
      "Reseller rights available with 15% markup limitation",
      "B2B usage permitted with attribution requirements",
      "Commercial modifications require creator approval"
    ],
    attribution: [
      "Creator attribution required in all public displays",
      "Link back to original work required for online usage",
      "Copyright notice must remain visible and unmodified",
      "Author credit must appear in readable 12pt font minimum",
      "Attribution required in video credits for 5+ seconds",
      "Social media posts must tag original creator",
      "Printed materials must include creator name and year",
      "Digital watermark removal strictly prohibited"
    ],
    geographic: [
      "Usage restricted in China and Russia for political content",
      "EU GDPR compliance required for data-related usage",
      "US market exclusive licensing available",
      "European Union members have preferential pricing",
      "Asian markets require local partner for distribution",
      "Middle East usage subject to cultural content review",
      "African territories eligible for development pricing",
      "Latin America commercial use requires Spanish translation"
    ],
    temporal: [
      "License expires after 24 months of first usage",
      "Exclusive usage rights for first 6 months after purchase",
      "Usage tracking required monthly for commercial licenses",
      "Annual renewal required for ongoing commercial use",
      "First year includes unlimited modifications",
      "Holiday season usage requires premium licensing",
      "Educational licenses valid during academic year only",
      "Beta testing period limited to 90 days maximum"
    ],
    content: [
      "Adult content usage strictly prohibited",
      "Political campaign usage requires separate approval",
      "Religious content modifications not permitted",
      "Violence or weapons imagery usage forbidden",
      "Medical or pharmaceutical usage requires disclaimer",
      "Educational use encouraged with reduced licensing",
      "Non-profit organizations receive 50% discount",
      "Scientific research usage permitted with citation"
    ],
    technical: [
      "Maximum resolution limited to 4K for standard license",
      "Print quality restricted to 300 DPI standard",
      "Video usage limited to 1080p for basic license",
      "Audio modifications require separate audio license",
      "3D rendering rights available as premium add-on",
      "API integration requires developer agreement",
      "Mobile app usage includes standard optimization",
      "Web usage optimized for responsive design included"
    ]
  };

  const ruleGuidelines = [
    {
      category: "Best Practices",
      guidelines: [
        "Be specific about permitted and prohibited uses",
        "Include clear geographical restrictions if needed",
        "Specify time limitations and renewal requirements",
        "Define commercial vs non-commercial use clearly",
        "Include attribution and credit requirements"
      ]
    },
    {
      category: "Legal Considerations",
      guidelines: [
        "Ensure rules comply with local copyright laws",
        "Consider international licensing regulations",
        "Include dispute resolution mechanisms",
        "Specify governing law and jurisdiction",
        "Address liability and warranty limitations"
      ]
    },
    {
      category: "Technical Specifications",
      guidelines: [
        "Define quality and resolution limitations",
        "Specify allowed file formats and modifications",
        "Include usage tracking requirements",
        "Address derivative work permissions",
        "Consider platform-specific restrictions"
      ]
    }
  ];

  const addCustomRule = () => {
    if (!newRuleText.trim()) return;
    
    const newRule = {
      id: Date.now(),
      type: 'Requirement',
      condition: newRuleText,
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

  const copyRuleExample = (example: string) => {
    setNewRuleText(example);
  };

  return (
    <div className="space-y-6">
      {/* Rule Syntax Helper */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-purple-500" />
              Enhanced Rule Syntax Helper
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
            {/* Rule Examples */}
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-yellow-500" />
                  Rule Examples by Category
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {Object.entries(ruleExamples).map(([category, examples]) => (
                    <div key={category}>
                      <h4 className="font-semibold mb-3 capitalize text-blue-600">
                        {category} Rules
                      </h4>
                      <div className="space-y-2">
                        {examples.map((example, index) => (
                          <div
                            key={index}
                            className="p-3 bg-gray-50 rounded-lg text-sm border hover:bg-gray-100 transition-colors group"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="flex-1">"{example}"</span>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => copyRuleExample(example)}
                                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 h-auto"
                              >
                                <Copy className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Guidelines */}
              <div>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-orange-500" />
                  Licensing Rule Guidelines
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {ruleGuidelines.map((section, index) => (
                    <Card key={index} className="border border-gray-200">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">{section.category}</CardTitle>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <ul className="space-y-2">
                          {section.guidelines.map((guideline, gIndex) => (
                            <li key={gIndex} className="text-sm text-gray-600 flex items-start gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                              {guideline}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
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
              {customRules.map((rule, index) => (
                <Card key={rule.id} className="border border-gray-200">
                  <CardContent className="p-4">
                    <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
                      <div className="flex items-center justify-center">
                        <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold">
                          {index + 1}
                        </div>
                      </div>
                      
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
                      
                      <div className="flex items-center gap-2">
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
