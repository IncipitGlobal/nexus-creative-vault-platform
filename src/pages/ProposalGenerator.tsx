
import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { 
  FileText, 
  Wand2, 
  Send, 
  Eye, 
  Download, 
  BarChart3,
  CheckCircle,
  Clock,
  TrendingUp
} from "lucide-react";

const ProposalGenerator = () => {
  const [proposals] = useState([
    { 
      id: "PROP-001", 
      client: "Global Fashion Brand", 
      title: "Art Licensing Partnership", 
      status: "sent", 
      value: "$25,000",
      date: "2024-01-15"
    },
    { 
      id: "PROP-002", 
      client: "Tech Company", 
      title: "Music Licensing for Campaign", 
      status: "draft", 
      value: "$15,000",
      date: "2024-01-20"
    },
    { 
      id: "PROP-003", 
      client: "Publishing House", 
      title: "Book Illustration Rights", 
      status: "accepted", 
      value: "$8,000",
      date: "2024-01-10"
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "accepted": return "bg-green-100 text-green-800";
      case "sent": return "bg-blue-100 text-blue-800";
      case "draft": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Proposal Generator</h1>
          <p className="text-gray-600">AI-powered proposals with professional templates and analytics</p>
        </div>

        <Tabs defaultValue="proposals" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="proposals">My Proposals</TabsTrigger>
            <TabsTrigger value="create">Create New</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="ai-assistant">AI Assistant</TabsTrigger>
          </TabsList>

          <TabsContent value="proposals">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle className="flex items-center gap-2">
                        <FileText className="h-5 w-5" />
                        Recent Proposals
                      </CardTitle>
                      <Button className="bg-blue-600 hover:bg-blue-700">
                        <Wand2 className="h-4 w-4 mr-2" />
                        Generate with AI
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {proposals.map((proposal) => (
                        <div key={proposal.id} className="border rounded-lg p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h3 className="font-semibold">{proposal.title}</h3>
                              <p className="text-gray-600">{proposal.client}</p>
                              <p className="text-sm text-gray-500">{proposal.id}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-lg">{proposal.value}</p>
                              <Badge className={getStatusColor(proposal.status)}>
                                {proposal.status}
                              </Badge>
                            </div>
                          </div>
                          <div className="flex justify-between items-center text-sm text-gray-600 mb-3">
                            <span>Created: {proposal.date}</span>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                            <Button size="sm" variant="outline">
                              <Download className="h-4 w-4 mr-1" />
                              PDF
                            </Button>
                            <Button size="sm" variant="outline">
                              <Send className="h-4 w-4 mr-1" />
                              Send
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Success Metrics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Win Rate</span>
                        <span className="font-semibold text-xl text-green-600">67%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Avg. Value</span>
                        <span className="font-semibold text-xl">$16,000</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Response Time</span>
                        <span className="font-semibold text-xl">3.2 days</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Total Value</span>
                        <span className="font-semibold text-xl text-blue-600">$48,000</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Quick Templates</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button className="w-full" variant="outline">Art Licensing</Button>
                    <Button className="w-full" variant="outline">Music Rights</Button>
                    <Button className="w-full" variant="outline">Brand Partnership</Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="create">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wand2 className="h-5 w-5" />
                  Create New Proposal
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Client Name</label>
                        <Input placeholder="Enter client name" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Project Title</label>
                        <Input placeholder="Enter project title" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Industry</label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select industry" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="fashion">Fashion</SelectItem>
                            <SelectItem value="tech">Technology</SelectItem>
                            <SelectItem value="entertainment">Entertainment</SelectItem>
                            <SelectItem value="publishing">Publishing</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Project Type</label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="licensing">IP Licensing</SelectItem>
                            <SelectItem value="collaboration">Collaboration</SelectItem>
                            <SelectItem value="consultation">Consultation</SelectItem>
                            <SelectItem value="custom">Custom Work</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Estimated Value</label>
                        <Input type="number" placeholder="0" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Timeline</label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select timeline" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1week">1 Week</SelectItem>
                            <SelectItem value="1month">1 Month</SelectItem>
                            <SelectItem value="3months">3 Months</SelectItem>
                            <SelectItem value="6months">6+ Months</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Template</label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Choose template" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="standard">Standard Proposal</SelectItem>
                            <SelectItem value="licensing">Licensing Agreement</SelectItem>
                            <SelectItem value="collaboration">Collaboration</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Special Requirements</label>
                        <Textarea placeholder="Any special requirements or notes..." rows={3} />
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Project Description</label>
                    <Textarea placeholder="Describe the project and what you're offering..." rows={4} />
                  </div>
                  
                  <div className="flex gap-4">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Wand2 className="h-4 w-4 mr-2" />
                      Generate with AI
                    </Button>
                    <Button variant="outline">Create Manually</Button>
                    <Button variant="outline">Save Draft</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="templates">
            <Card>
              <CardHeader>
                <CardTitle>Proposal Templates</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { name: "Art Licensing", industry: "Creative", usage: "High" },
                    { name: "Music Rights", industry: "Entertainment", usage: "Medium" },
                    { name: "Brand Partnership", industry: "Marketing", usage: "High" },
                    { name: "Consultation", industry: "Professional", usage: "Medium" },
                    { name: "Co-Creation", industry: "Collaborative", usage: "Low" },
                    { name: "Custom Design", industry: "Creative", usage: "Medium" }
                  ].map((template, index) => (
                    <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
                      <div className="h-32 bg-gradient-to-br from-blue-100 to-purple-100 rounded mb-3 flex items-center justify-center">
                        <FileText className="h-8 w-8 text-blue-600" />
                      </div>
                      <h3 className="font-semibold mb-2">{template.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">{template.industry}</p>
                      <div className="flex justify-between items-center mb-3">
                        <Badge variant="outline" className="text-xs">
                          {template.usage} Usage
                        </Badge>
                      </div>
                      <Button size="sm" className="w-full">Use Template</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Proposal Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Total Proposals</span>
                      <span className="font-semibold">24</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Accepted</span>
                      <span className="font-semibold text-green-600">16</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Pending</span>
                      <span className="font-semibold text-yellow-600">5</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Rejected</span>
                      <span className="font-semibold text-red-600">3</span>
                    </div>
                    <div className="pt-4 border-t">
                      <div className="flex justify-between items-center mb-2">
                        <span>Success Rate</span>
                        <span className="font-semibold">67%</span>
                      </div>
                      <Progress value={67} />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Revenue Insights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Total Value Proposed</span>
                      <span className="font-semibold">$384,000</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Won Value</span>
                      <span className="font-semibold text-green-600">$256,000</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Pending Value</span>
                      <span className="font-semibold text-yellow-600">$80,000</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Average Deal Size</span>
                      <span className="font-semibold">$16,000</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="ai-assistant">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wand2 className="h-5 w-5" />
                  AI Proposal Assistant
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Wand2 className="h-16 w-16 text-blue-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">AI-Powered Proposal Generation</h3>
                  <p className="text-gray-600 mb-4">Let AI help you create compelling proposals based on your requirements</p>
                  <Button className="bg-blue-600 hover:bg-blue-700">Start AI Assistant</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default ProposalGenerator;
