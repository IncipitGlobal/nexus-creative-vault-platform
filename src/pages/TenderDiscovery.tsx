
import React, { useState } from 'react';
import { Navigation } from "@/components/Navigation";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Search, 
  Filter, 
  Globe, 
  Calendar, 
  DollarSign, 
  Users, 
  FileText, 
  TrendingUp,
  MapPin,
  Clock,
  Award,
  Eye,
  Building,
  Target,
  Zap,
  CheckCircle,
  AlertCircle,
  BarChart3
} from 'lucide-react';
import { Link } from 'react-router-dom';

const TenderDiscovery = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedCountry, setSelectedCountry] = useState('all');

  const categories = [
    'all', 'Creative Services', 'Digital Media', 'Branding & Marketing', 
    'Entertainment', 'Technology', 'Education', 'Healthcare', 'Government'
  ];

  const regions = [
    'all', 'North America', 'Europe', 'Asia Pacific', 'Latin America', 
    'Middle East', 'Africa', 'Global'
  ];

  const countries = [
    'all', 'United States', 'United Kingdom', 'Canada', 'Germany', 'France',
    'Australia', 'Japan', 'Brazil', 'India', 'China', 'Singapore'
  ];

  const activeTenders = [
    {
      id: 1,
      title: "Global Rebranding Initiative for Tech Corporation",
      organization: "TechCorp International",
      category: "Branding & Marketing",
      region: "Global",
      country: "United States",
      budget: "$2.5M - $5M",
      deadline: "2024-03-15",
      description: "Comprehensive rebranding project including logo design, brand guidelines, and digital asset creation",
      requirements: [
        "Minimum 5 years branding experience",
        "Portfolio of global campaigns",
        "Team of 10+ professionals",
        "ISO certification required"
      ],
      status: "Active",
      applicants: 45,
      daysLeft: 25,
      aiMatch: 92,
      tags: ["Branding", "Digital Assets", "Global", "Corporate"],
      estimatedDuration: "12 months",
      contactPerson: "Sarah Johnson, Procurement Manager"
    },
    {
      id: 2,
      title: "Educational Content Creation Platform",
      organization: "Global Education Alliance",
      category: "Education",
      region: "Europe",
      country: "United Kingdom",
      budget: "$800K - $1.2M",
      deadline: "2024-02-28",
      description: "Development of interactive educational content and IP licensing for online learning platform",
      requirements: [
        "Educational content expertise",
        "IP licensing experience",
        "Multimedia production capabilities",
        "Multi-language support"
      ],
      status: "Active",
      applicants: 23,
      daysLeft: 18,
      aiMatch: 87,
      tags: ["Education", "Content", "IP Licensing", "Digital"],
      estimatedDuration: "8 months",
      contactPerson: "Dr. Michael Chen, Program Director"
    },
    {
      id: 3,
      title: "Entertainment IP Portfolio Development",
      organization: "Media Entertainment Group",
      category: "Entertainment",
      region: "North America",
      country: "Canada",
      budget: "$1.5M - $3M",
      deadline: "2024-04-01",
      description: "Creating original IP portfolio for streaming platform including characters, stories, and merchandising rights",
      requirements: [
        "Original content creation",
        "Character design expertise",
        "Merchandising experience",
        "Animation capabilities"
      ],
      status: "Active",
      applicants: 67,
      daysLeft: 42,
      aiMatch: 95,
      tags: ["Entertainment", "Original IP", "Characters", "Streaming"],
      estimatedDuration: "18 months",
      contactPerson: "Lisa Rodriguez, Creative Director"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Closing Soon': return 'bg-yellow-100 text-yellow-800';
      case 'Under Review': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getAIMatchColor = (score: number) => {
    if (score >= 90) return 'bg-green-500';
    if (score >= 80) return 'bg-blue-500';
    if (score >= 70) return 'bg-yellow-500';
    return 'bg-gray-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Navigation />
      
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-indigo-900 via-purple-900 to-blue-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Ccircle cx="3" cy="3" r="1"/%3E%3C/g%3E%3C/svg%3E')]"></div>
        <div className="relative container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
              Tender Discovery Platform
            </h1>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Discover global collaboration opportunities and connect with organizations seeking creative IP solutions
            </p>
            
            {/* Search Bar */}
            <div className="max-w-3xl mx-auto">
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-6 w-6 text-gray-400 group-hover:text-blue-400 transition-colors" />
                <Input
                  placeholder="Search tenders, organizations, or project types..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-14 py-6 text-lg bg-white/10 backdrop-blur-sm border-white/20 text-white placeholder-gray-300 focus:bg-white/20 transition-all"
                />
                <Button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-purple-600 hover:bg-purple-700 px-8">
                  <Zap className="h-4 w-4 mr-2" />
                  AI Search
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-200">500+</div>
                <div className="text-sm text-gray-300">Active Tenders</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-200">$50M+</div>
                <div className="text-sm text-gray-300">Total Value</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-indigo-200">195</div>
                <div className="text-sm text-gray-300">Countries</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-200">85%</div>
                <div className="text-sm text-gray-300">Success Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Advanced Filters */}
        <Card className="mb-8 shadow-lg border-0">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <Target className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger>
                  <Globe className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Region" />
                </SelectTrigger>
                <SelectContent>
                  {regions.map(region => (
                    <SelectItem key={region} value={region}>
                      {region === 'all' ? 'All Regions' : region}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                <SelectTrigger>
                  <MapPin className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Country" />
                </SelectTrigger>
                <SelectContent>
                  {countries.map(country => (
                    <SelectItem key={country} value={country}>
                      {country === 'all' ? 'All Countries' : country}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700">
                <Filter className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="active" className="space-y-8">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:grid-cols-5">
            <TabsTrigger value="active">Active Tenders</TabsTrigger>
            <TabsTrigger value="closing-soon">Closing Soon</TabsTrigger>
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="my-applications">My Applications</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Active Tender Opportunities</h2>
              <div className="flex items-center space-x-4">
                <Badge className="bg-green-100 text-green-800">
                  {activeTenders.length} Active Tenders
                </Badge>
                <Button variant="outline">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Export Data
                </Button>
              </div>
            </div>

            <div className="space-y-6">
              {activeTenders.map((tender) => (
                <Card key={tender.id} className="hover:shadow-xl transition-all duration-300 border-0 bg-white overflow-hidden">
                  <CardContent className="p-0">
                    <div className="flex">
                      {/* Main Content */}
                      <div className="flex-1 p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors">
                                {tender.title}
                              </h3>
                              <Badge className={getStatusColor(tender.status)}>
                                {tender.status}
                              </Badge>
                            </div>
                            <div className="flex items-center text-sm text-gray-600 mb-3">
                              <Building className="h-4 w-4 mr-1" />
                              <span className="mr-4">{tender.organization}</span>
                              <MapPin className="h-4 w-4 mr-1" />
                              <span className="mr-4">{tender.country}</span>
                              <Badge variant="outline">{tender.category}</Badge>
                            </div>
                            <p className="text-gray-700 mb-4 line-clamp-2">{tender.description}</p>
                          </div>
                          
                          <div className="text-right ml-6">
                            <div className={`inline-flex items-center px-3 py-1 rounded-full text-white text-sm font-medium ${getAIMatchColor(tender.aiMatch)}`}>
                              <Zap className="h-3 w-3 mr-1" />
                              {tender.aiMatch}% Match
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                          <div className="flex items-center">
                            <DollarSign className="h-4 w-4 text-green-600 mr-2" />
                            <div>
                              <p className="text-sm text-gray-500">Budget</p>
                              <p className="font-semibold text-green-600">{tender.budget}</p>
                            </div>
                          </div>
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 text-blue-600 mr-2" />
                            <div>
                              <p className="text-sm text-gray-500">Deadline</p>
                              <p className="font-semibold">{tender.deadline}</p>
                            </div>
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 text-purple-600 mr-2" />
                            <div>
                              <p className="text-sm text-gray-500">Duration</p>
                              <p className="font-semibold">{tender.estimatedDuration}</p>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span className="flex items-center">
                              <Users className="h-4 w-4 mr-1" />
                              {tender.applicants} applicants
                            </span>
                            <span className="flex items-center">
                              <AlertCircle className="h-4 w-4 mr-1" />
                              {tender.daysLeft} days left
                            </span>
                          </div>
                          <div className="flex gap-2">
                            <Link to={`/tender/${tender.id}`}>
                              <Button variant="outline">
                                <Eye className="h-4 w-4 mr-2" />
                                View Details
                              </Button>
                            </Link>
                            <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700">
                              Apply Now
                            </Button>
                          </div>
                        </div>

                        {/* Progress Bar for Deadline */}
                        <div className="mt-4">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm text-gray-600">Time Remaining</span>
                            <span className="text-sm font-medium">{tender.daysLeft} days</span>
                          </div>
                          <Progress 
                            value={(tender.daysLeft / 60) * 100} 
                            className="h-2"
                          />
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mt-4">
                          {tender.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Side Panel */}
                      <div className="w-80 bg-gradient-to-br from-gray-50 to-blue-50 p-6 border-l">
                        <h4 className="font-semibold mb-4">Requirements</h4>
                        <ul className="space-y-2 mb-6">
                          {tender.requirements.map((req, index) => (
                            <li key={index} className="flex items-start text-sm">
                              <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700">{req}</span>
                            </li>
                          ))}
                        </ul>
                        
                        <div className="border-t pt-4">
                          <h5 className="font-medium mb-2">Contact Person</h5>
                          <p className="text-sm text-gray-600">{tender.contactPerson}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="closing-soon" className="space-y-6">
            <div className="text-center py-20">
              <Clock className="h-16 w-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Tenders Closing Soon</h3>
              <p className="text-gray-600 mb-6">Opportunities with approaching deadlines</p>
              <Button className="bg-gradient-to-r from-orange-600 to-red-600">
                View Urgent Tenders
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="upcoming" className="space-y-6">
            <div className="text-center py-20">
              <Calendar className="h-16 w-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Upcoming Opportunities</h3>
              <p className="text-gray-600 mb-6">Future tenders to prepare for</p>
              <Button className="bg-gradient-to-r from-green-600 to-blue-600">
                Set Alerts
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="my-applications" className="space-y-6">
            <div className="text-center py-20">
              <FileText className="h-16 w-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">My Applications</h3>
              <p className="text-gray-600 mb-6">Track your submitted proposals and applications</p>
              <Button className="bg-gradient-to-r from-purple-600 to-indigo-600">
                View Applications
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="text-center py-20">
              <TrendingUp className="h-16 w-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Tender Analytics</h3>
              <p className="text-gray-600 mb-6">AI-powered insights and performance tracking</p>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600">
                View Analytics
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default TenderDiscovery;
