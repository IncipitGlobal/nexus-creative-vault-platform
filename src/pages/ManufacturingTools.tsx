
import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Factory, 
  Package, 
  Truck, 
  DollarSign, 
  BarChart3, 
  CheckCircle, 
  AlertTriangle,
  TrendingUp,
  Users,
  Calendar
} from "lucide-react";

const ManufacturingTools = () => {
  const [selectedProduct, setSelectedProduct] = useState("product-1");

  const productionData = [
    { id: "product-1", name: "Licensed T-Shirts", status: "In Production", progress: 75, quantity: 5000, cost: "$15,000" },
    { id: "product-2", name: "Co-branded Mugs", status: "Quality Check", progress: 90, quantity: 2000, cost: "$8,000" },
    { id: "product-3", name: "Licensed Posters", status: "Planning", progress: 25, quantity: 10000, cost: "$25,000" }
  ];

  const qualityMetrics = [
    { metric: "Defect Rate", value: "2.3%", status: "good", target: "<3%" },
    { metric: "Production Efficiency", value: "94%", status: "excellent", target: ">90%" },
    { metric: "On-time Delivery", value: "89%", status: "warning", target: ">95%" },
    { metric: "Cost Variance", value: "+5%", status: "warning", target: "±3%" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent": return "bg-green-100 text-green-800";
      case "good": return "bg-blue-100 text-blue-800";
      case "warning": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Manufacturing Tools</h1>
          <p className="text-gray-600">Optimize production and manage licensed product manufacturing</p>
        </div>

        <Tabs defaultValue="production" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="production">Production Planning</TabsTrigger>
            <TabsTrigger value="quality">Quality Control</TabsTrigger>
            <TabsTrigger value="supply">Supply Chain</TabsTrigger>
            <TabsTrigger value="cost">Cost Analysis</TabsTrigger>
            <TabsTrigger value="inventory">Inventory</TabsTrigger>
          </TabsList>

          <TabsContent value="production">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Factory className="h-5 w-5" />
                      Active Production Lines
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {productionData.map((product) => (
                        <div key={product.id} className="border rounded-lg p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h3 className="font-semibold">{product.name}</h3>
                              <p className="text-sm text-gray-600">Quantity: {product.quantity}</p>
                            </div>
                            <div className="text-right">
                              <Badge variant="outline">{product.status}</Badge>
                              <p className="text-sm font-medium mt-1">{product.cost}</p>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Progress</span>
                              <span>{product.progress}%</span>
                            </div>
                            <Progress value={product.progress} />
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
                    <CardTitle className="text-lg">Production Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Active Lines</span>
                        <span className="font-semibold">3</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total Units</span>
                        <span className="font-semibold">17,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total Cost</span>
                        <span className="font-semibold">$48,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Avg. Efficiency</span>
                        <span className="font-semibold">86%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button className="w-full" variant="outline">Schedule Production</Button>
                    <Button className="w-full" variant="outline">Update Quantities</Button>
                    <Button className="w-full" variant="outline">Generate Report</Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="quality">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5" />
                    Quality Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {qualityMetrics.map((metric, index) => (
                      <div key={index} className="flex justify-between items-center p-3 border rounded-lg">
                        <div>
                          <p className="font-medium">{metric.metric}</p>
                          <p className="text-sm text-gray-600">Target: {metric.target}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-lg">{metric.value}</p>
                          <Badge className={getStatusColor(metric.status)}>
                            {metric.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Compliance Tracking</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <span>ISO 9001 Certification</span>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Valid</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5 text-yellow-600" />
                        <span>Safety Inspection</span>
                      </div>
                      <Badge className="bg-yellow-100 text-yellow-800">Due Soon</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <span>Environmental Compliance</span>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Compliant</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="supply">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="h-5 w-5" />
                  Supply Chain Optimization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Truck className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Supply Chain Dashboard</h3>
                  <p className="text-gray-600 mb-4">Track suppliers, deliveries, and optimize your supply chain</p>
                  <Button>Configure Supply Chain</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="cost">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Cost Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <BarChart3 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Manufacturing Cost Analysis</h3>
                  <p className="text-gray-600 mb-4">Analyze costs and optimize manufacturing expenses</p>
                  <Button>View Cost Breakdown</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="inventory">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  Inventory Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Licensed Merchandise Inventory</h3>
                  <p className="text-gray-600 mb-4">Track stock levels and manage licensed product inventory</p>
                  <Button>Manage Inventory</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default ManufacturingTools;
