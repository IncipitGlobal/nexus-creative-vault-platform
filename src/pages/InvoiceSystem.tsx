
import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  FileText, 
  Plus, 
  Send, 
  Eye, 
  Download, 
  Calendar, 
  DollarSign,
  Clock,
  CheckCircle,
  AlertCircle
} from "lucide-react";

const InvoiceSystem = () => {
  const [invoices] = useState([
    { 
      id: "INV-001", 
      client: "Creative Studio LLC", 
      amount: "$2,500", 
      status: "paid", 
      date: "2024-01-15",
      dueDate: "2024-02-15"
    },
    { 
      id: "INV-002", 
      client: "Marketing Agency", 
      amount: "$1,800", 
      status: "pending", 
      date: "2024-01-20",
      dueDate: "2024-02-20"
    },
    { 
      id: "INV-003", 
      client: "Tech Startup", 
      amount: "$3,200", 
      status: "overdue", 
      date: "2024-01-10",
      dueDate: "2024-02-10"
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid": return "bg-green-100 text-green-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "overdue": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "paid": return <CheckCircle className="h-4 w-4" />;
      case "pending": return <Clock className="h-4 w-4" />;
      case "overdue": return <AlertCircle className="h-4 w-4" />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Invoice System</h1>
          <p className="text-gray-600">Professional invoicing for creators and licensing agreements</p>
        </div>

        <Tabs defaultValue="invoices" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="invoices">All Invoices</TabsTrigger>
            <TabsTrigger value="create">Create Invoice</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="invoices">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle className="flex items-center gap-2">
                        <FileText className="h-5 w-5" />
                        Recent Invoices
                      </CardTitle>
                      <Button className="bg-purple-600 hover:bg-purple-700">
                        <Plus className="h-4 w-4 mr-2" />
                        New Invoice
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {invoices.map((invoice) => (
                        <div key={invoice.id} className="border rounded-lg p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h3 className="font-semibold">{invoice.id}</h3>
                              <p className="text-gray-600">{invoice.client}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-lg">{invoice.amount}</p>
                              <Badge className={`${getStatusColor(invoice.status)} flex items-center gap-1 mt-1`}>
                                {getStatusIcon(invoice.status)}
                                {invoice.status}
                              </Badge>
                            </div>
                          </div>
                          <div className="flex justify-between items-center text-sm text-gray-600">
                            <span>Created: {invoice.date}</span>
                            <span>Due: {invoice.dueDate}</span>
                          </div>
                          <div className="flex gap-2 mt-3">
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
                    <CardTitle className="text-lg">Invoice Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Total Outstanding</span>
                        <span className="font-semibold text-xl text-red-600">$5,000</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Paid This Month</span>
                        <span className="font-semibold text-xl text-green-600">$2,500</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Pending</span>
                        <span className="font-semibold text-xl text-yellow-600">$1,800</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Overdue</span>
                        <span className="font-semibold text-xl text-red-600">$3,200</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button className="w-full" variant="outline">Send Reminders</Button>
                    <Button className="w-full" variant="outline">Export Report</Button>
                    <Button className="w-full" variant="outline">Payment Settings</Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="create">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5" />
                  Create New Invoice
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Client Information</label>
                      <Input placeholder="Client name" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Client Email</label>
                      <Input type="email" placeholder="client@example.com" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Invoice Date</label>
                      <Input type="date" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Due Date</label>
                      <Input type="date" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Currency</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select currency" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="usd">USD ($)</SelectItem>
                          <SelectItem value="eur">EUR (€)</SelectItem>
                          <SelectItem value="gbp">GBP (£)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Service Description</label>
                      <Textarea placeholder="Describe the services or licensing agreement..." rows={3} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Amount</label>
                      <Input type="number" placeholder="0.00" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Tax Rate (%)</label>
                      <Input type="number" placeholder="0" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Additional Notes</label>
                      <Textarea placeholder="Payment terms, additional information..." rows={3} />
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-4 mt-6">
                  <Button className="bg-purple-600 hover:bg-purple-700">Create Invoice</Button>
                  <Button variant="outline">Save as Draft</Button>
                  <Button variant="outline">Preview</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="templates">
            <Card>
              <CardHeader>
                <CardTitle>Invoice Templates</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {["Creative Services", "Licensing Agreement", "Consultation"].map((template, index) => (
                    <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
                      <div className="h-32 bg-gray-100 rounded mb-3 flex items-center justify-center">
                        <FileText className="h-8 w-8 text-gray-400" />
                      </div>
                      <h3 className="font-semibold mb-2">{template}</h3>
                      <p className="text-sm text-gray-600 mb-3">Professional template for {template.toLowerCase()}</p>
                      <Button size="sm" className="w-full">Use Template</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Invoice Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-4">Company Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input placeholder="Company name" />
                      <Input placeholder="Email address" />
                      <Input placeholder="Phone number" />
                      <Input placeholder="Website" />
                      <Textarea placeholder="Address" rows={3} className="md:col-span-2" />
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-4">Payment Settings</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span>Default payment terms</span>
                        <Select>
                          <SelectTrigger className="w-48">
                            <SelectValue placeholder="Net 30" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="net15">Net 15</SelectItem>
                            <SelectItem value="net30">Net 30</SelectItem>
                            <SelectItem value="net60">Net 60</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Auto-send reminders</span>
                        <Button variant="outline" size="sm">Configure</Button>
                      </div>
                    </div>
                  </div>
                  
                  <Button className="bg-purple-600 hover:bg-purple-700">Save Settings</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default InvoiceSystem;
