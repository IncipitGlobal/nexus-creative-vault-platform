
import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Search, Filter, Globe, Clock, DollarSign, MapPin, Calendar,
  Briefcase, Users, Target, TrendingUp, Star, Award, 
  FileText, Send, AlertCircle, CheckCircle
} from 'lucide-react';

const TenderDiscovery = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedRegion, setSelectedRegion] = useState('Global');
  const [selectedCountry, setSelectedCountry] = useState('All');

  const categories = ['All', 'Technology', 'Creative Services', 'Consulting', 'Manufacturing', 'Healthcare', 'Education'];
  const regions = ['Global', 'North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East & Africa'];
  const countries = ['All', 'United States', 'United Kingdom', 'Germany', 'Japan', 'Canada', 'Australia', 'France', 'Netherlands'];

  const tenders = [
    {
      id: 1,
      title: "Digital Innovation Platform Development",
      organization: "European Commission",
      logo: "/placeholder.svg",
      category: "Technology",
      budget: "€2,500,000",
      deadline: "2024-04-15",
      location: "Brussels, Belgium",
      region: "Europe",
      description: "Seeking innovative solutions for a comprehensive digital platform to enhance citizen services across EU member states.",
      requirements: ["5+ years experience", "EU-based company", "ISO 27001 certified"],
      matchScore: 92,
      status: "Open",
      applicants: 23,
      daysLeft: 15
    },
    {
      id: 2,
      title: "Sustainable Energy Consulting Services",
      organization: "Ministry of Energy - Canada",
      logo: "/placeholder.svg",
      category: "Consulting",
      budget: "CAD $1,800,000",
      deadline: "2024-04-20",
      location: "Ottawa, Canada",
      region: "North America",
      description: "Comprehensive consulting services for renewable energy infrastructure development and implementation strategy.",
      requirements: ["Environmental certification", "10+ years experience", "Local presence"],
      matchScore: 88,
      status: "Open",
      applicants: 18,
      daysLeft: 20
    },
    {
      id: 3,
      title: "Healthcare Digital Transformation",
      organization: "NHS Digital",
      logo: "/placeholder.svg",
      category: "Healthcare",
      budget: "£3,200,000",
      deadline: "2024-05-01",
      location: "London, United Kingdom",
      region: "Europe",
      description: "Digital transformation initiative for healthcare services including AI-powered diagnostics and patient management systems.",
      requirements: ["Healthcare sector experience", "GDPR compliance", "AI/ML expertise"],
      matchScore: 85,
      status: "Open",
      applicants: 31,
      daysLeft: 31
    }
  ];

  const applicationProgress = [
    {
      id: 1,
      tender: "Smart City Infrastructure",
      status: "Submitted",
      progress: 100,
      nextStep: "Awaiting review",
      deadline: "2024-04-10"
    },
    {
      id: 2,
      tender: "Educational Technology Platform",
      status: "In Progress",
      progress: 75,
      nextStep: "Submit final documents",
      deadline: "2024-04-12"
    },
    {
      id: 3,
      tender: "Green Energy Initiative",
      status: "Draft",
      progress: 30,
      nextStep: "Complete technical proposal",
      deadline: "2024-04-18"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Open': return 'bg-green-100 text-green-800';
      case 'Closing Soon': return 'bg-orange-100 text-orange-800';
      case 'Closed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-100';
    if (score >= 80) return 'text-blue-600 bg-blue-100';
    if (score >= 70) return 'text-orange-600 bg-orange-100';
    return 'text-red-600 bg-red-100';
  };

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-green-600 via-blue-600 to-purple-700 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Tender <span className="text-green-200">Discovery</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
                Discover collaboration opportunities worldwide with AI-powered matching and progress tracking
              </p>
              
              {/* Search Section */}
              <div className="max-w-4xl mx-auto space-y-4">
                <div className="relative">
                  <Search className="absolute left-4 top-3 h-5 w-5 text-gray-400" />
                  <Input
                    placeholder="Search tenders by keywords, organization, or location..."
                    className="pl-12 pr-4 py-3 text-lg bg-white/10 backdrop-blur-sm border-white/20 text-white placeholder-blue-200"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                
                {/* Quick Filters */}
                <div className="flex flex-wrap justify-center gap-4">
                  <select 
                    className="bg-white/10 backdrop-blur-sm border-white/20 text-white rounded-lg px-4 py-2"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                  >
                    {categories.map(category => (
                      <option key={category} value={category} className="text-gray-900">{category}</option>
                    ))}
                  </select>
                  
                  <select 
                    className="bg-white/10 backdrop-blur-sm border-white/20 text-white rounded-lg px-4 py-2"
                    value={selectedRegion}
                    onChange={(e) => setSelectedRegion(e.target.value)}
                  >
                    {regions.map(region => (
                      <option key={region} value={region} className="text-gray-900">{region}</option>
                    ))}
                  </select>
                  
                  <select 
                    className="bg-white/10 backdrop-blur-sm border-white/20 text-white rounded-lg px-4 py-2"
                    value={selectedCountry}
                    onChange={(e) => setSelectedCountry(e.target.value)}
                  >
                    {countries.map(country => (
                      <option key={country} value={country} className="text-gray-900">{country}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* AI Matching Results */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-3xl font-bold flex items-center">
                    <Target className="h-8 w-8 mr-3 text-blue-600" />
                    AI-Matched Opportunities
                  </h2>
                  <Badge className="bg-blue-100 text-blue-800">
                    {tenders.length} matches found
                  </Badge>
                </div>
                
                <div className="space-y-6">
                  {tenders.map((tender) => (
                    <Card key={tender.id} className="overflow-hidden hover:shadow-xl transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-start space-x-4">
                            <Avatar className="w-12 h-12">
                              <AvatarImage src={tender.logo} />
                              <AvatarFallback>{tender.organization.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <h3 className="text-xl font-bold mb-1">{tender.title}</h3>
                              <p className="text-gray-600">{tender.organization}</p>
                            </div>
                          </div>
                          
                          <div className="text-right">
                            <Badge className={`mb-2 ${getMatchScoreColor(tender.matchScore)}`}>
                              {tender.matchScore}% Match
                            </Badge>
                            <br />
                            <Badge className={getStatusColor(tender.status)}>
                              {tender.status}
                            </Badge>
                          </div>
                        </div>
                        
                        <p className="text-gray-700 mb-4">{tender.description}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                          <div className="flex items-center text-sm">
                            <DollarSign className="w-4 h-4 mr-2 text-green-600" />
                            <span className="font-semibold">{tender.budget}</span>
                          </div>
                          <div className="flex items-center text-sm">
                            <Calendar className="w-4 h-4 mr-2 text-blue-600" />
                            <span>{tender.daysLeft} days left</span>
                          </div>
                          <div className="flex items-center text-sm">
                            <MapPin className="w-4 h-4 mr-2 text-purple-600" />
                            <span>{tender.location}</span>
                          </div>
                          <div className="flex items-center text-sm">
                            <Users className="w-4 h-4 mr-2 text-orange-600" />
                            <span>{tender.applicants} applicants</span>
                          </div>
                        </div>
                        
                        <div className="mb-4">
                          <h4 className="font-semibold mb-2">Key Requirements:</h4>
                          <div className="flex flex-wrap gap-2">
                            {tender.requirements.map((req, idx) => (
                              <Badge key={idx} variant="outline">{req}</Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <Badge variant="secondary">{tender.category}</Badge>
                          <div className="space-x-2">
                            <Button variant="outline">View Details</Button>
                            <Button className="bg-gradient-to-r from-green-600 to-blue-600">
                              Apply Now
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Application Progress */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2" />
                    Application Progress
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {applicationProgress.map((app) => (
                      <div key={app.id} className="border rounded-lg p-3">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-sm">{app.tender}</h4>
                          <Badge variant="outline" className="text-xs">{app.status}</Badge>
                        </div>
                        
                        <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{ width: `${app.progress}%` }}
                          ></div>
                        </div>
                        
                        <div className="text-xs text-gray-600">
                          <p>{app.nextStep}</p>
                          <p className="flex items-center mt-1">
                            <Clock className="w-3 h-3 mr-1" />
                            Due: {app.deadline}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Award className="w-5 h-5 mr-2" />
                    Your Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-sm">Success Rate</span>
                      <span className="font-semibold">73%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Applications Submitted</span>
                      <span className="font-semibold">12</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Won Tenders</span>
                      <span className="font-semibold">8</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Total Value Won</span>
                      <span className="font-semibold">$2.4M</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Alerts & Notifications */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <AlertCircle className="w-5 h-5 mr-2" />
                    Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-2">
                      <AlertCircle className="w-4 h-4 text-orange-500 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-medium">Deadline Approaching</p>
                        <p className="text-gray-600">Tech Platform proposal due in 3 days</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-medium">New Match Found</p>
                        <p className="text-gray-600">95% match for Healthcare AI project</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Resources */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="w-5 h-5 mr-2" />
                    Resources
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Button variant="ghost" className="w-full justify-start text-sm">
                      Proposal Templates
                    </Button>
                    <Button variant="ghost" className="w-full justify-start text-sm">
                      Best Practices Guide
                    </Button>
                    <Button variant="ghost" className="w-full justify-start text-sm">
                      Legal Requirements
                    </Button>
                    <Button variant="ghost" className="w-full justify-start text-sm">
                      Pricing Strategies
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TenderDiscovery;
