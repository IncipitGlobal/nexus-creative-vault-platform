
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Factory, Scale, Truck, Users, FileText, Calculator, Receipt } from "lucide-react";
import { Link } from "react-router-dom";

const BusinessTools = () => {
  const industryTools = [
    {
      id: "manufacturing",
      title: "Manufacturing & Factories",
      icon: Factory,
      description: "Product licensing, quality control, and supply chain optimization",
      features: ["Production Planning", "Quality Control", "Supply Chain", "Cost Analysis"],
      path: "/business-tools/manufacturing"
    },
    {
      id: "legal",
      title: "Legal Services", 
      icon: Scale,
      description: "IP portfolio management and legal document automation",
      features: ["Portfolio Management", "Document Templates", "Compliance", "Case Management"],
      path: "/business-tools/legal"
    },
    {
      id: "logistics",
      title: "Logistics & Distribution",
      icon: Truck,
      description: "Licensed product shipping and international trade",
      features: ["Shipping Tracking", "Trade Docs", "Compliance", "Cost Optimization"],
      path: "/business-tools/logistics"
    },
    {
      id: "creators",
      title: "Content Creators",
      icon: Users,
      description: "Brand partnerships and content monetization",
      features: ["Brand Management", "Content Licensing", "Analytics", "Revenue Optimization"],
      path: "/business-tools/creators"
    }
  ];

  const businessIntegrations = [
    {
      title: "Invoice System",
      icon: FileText,
      description: "Professional invoicing with automated billing",
      path: "/business-tools/invoices"
    },
    {
      title: "Proposal Generator", 
      icon: Receipt,
      description: "AI-powered proposals with e-signature integration",
      path: "/business-tools/proposals"
    },
    {
      title: "Accounting Dashboard",
      icon: Calculator,
      description: "Comprehensive financial tracking and reporting",
      path: "/business-tools/accounting"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Business Tools Suite</h1>
          <p className="text-gray-600">Comprehensive tools tailored for different industries and business needs</p>
        </div>

        <Tabs defaultValue="industry" className="space-y-8">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="industry">Industry-Specific Tools</TabsTrigger>
            <TabsTrigger value="integration">Business Integration</TabsTrigger>
          </TabsList>

          <TabsContent value="industry">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {industryTools.map((tool) => {
                const IconComponent = tool.icon;
                return (
                  <Card key={tool.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className="p-3 bg-purple-100 rounded-lg">
                          <IconComponent className="h-6 w-6 text-purple-600" />
                        </div>
                        <div>
                          <CardTitle className="text-xl">{tool.title}</CardTitle>
                          <p className="text-gray-600 text-sm">{tool.description}</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium mb-2">Key Features:</h4>
                          <div className="grid grid-cols-2 gap-2">
                            {tool.features.map((feature, index) => (
                              <div key={index} className="text-sm text-gray-600 flex items-center">
                                <div className="w-2 h-2 bg-purple-600 rounded-full mr-2"></div>
                                {feature}
                              </div>
                            ))}
                          </div>
                        </div>
                        <Link to={tool.path}>
                          <Button className="w-full bg-purple-600 hover:bg-purple-700">
                            Explore {tool.title} Tools
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="integration">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {businessIntegrations.map((integration, index) => {
                const IconComponent = integration.icon;
                return (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="text-center">
                      <div className="mx-auto p-4 bg-blue-100 rounded-full w-fit mb-4">
                        <IconComponent className="h-8 w-8 text-blue-600" />
                      </div>
                      <CardTitle className="text-xl">{integration.title}</CardTitle>
                      <p className="text-gray-600 text-sm">{integration.description}</p>
                    </CardHeader>
                    <CardContent>
                      <Link to={integration.path}>
                        <Button className="w-full bg-blue-600 hover:bg-blue-700">
                          Launch Tool
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default BusinessTools;
