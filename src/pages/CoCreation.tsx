
import { useState } from "react";
import { Link } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { 
  Plus, 
  Users, 
  Calendar, 
  FileText, 
  MessageCircle, 
  Video, 
  Share2, 
  Clock, 
  DollarSign,
  CheckCircle,
  AlertCircle,
  Star,
  Heart,
  Bookmark,
  TrendingUp,
  Award,
  Filter,
  Search,
  Grid3X3,
  List,
  Zap
} from "lucide-react";

const CoCreation = () => {
  const [showCreateProject, setShowCreateProject] = useState(false);
  const [viewMode, setViewMode] = useState("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [likedProjects, setLikedProjects] = useState<number[]>([]);
  const [bookmarkedProjects, setBookmarkedProjects] = useState<number[]>([]);

  // Enhanced mock data for projects
  const mockProjects = [
    {
      id: 1,
      title: "Digital Art Collection: Future Cities",
      description: "Collaborative project to create a series of futuristic cityscape illustrations",
      status: "active",
      progress: 65,
      collaborators: 4,
      deadline: "2024-06-15",
      category: "Art",
      budget: 15000,
      roles: ["Lead Artist", "3D Modeler", "Concept Designer", "Project Manager"],
      creator: {
        name: "Alex Chen",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
        verified: true,
        rating: 4.9
      },
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400",
      trending: true,
      featured: false,
      views: 2156,
      likes: 167,
      bookmarks: 45,
      tags: ["Digital Art", "Collaboration", "Future Cities"],
      aiMatchScore: 92
    },
    {
      id: 2,
      title: "Indie Game Soundtrack",
      description: "Creating an atmospheric soundtrack for an upcoming indie adventure game",
      status: "recruiting",
      progress: 20,
      collaborators: 2,
      deadline: "2024-07-30",
      category: "Music",
      budget: 8000,
      roles: ["Composer", "Sound Designer", "Audio Engineer"],
      creator: {
        name: "Sarah Johnson",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100",
        verified: true,
        rating: 4.7
      },
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400",
      trending: true,
      featured: true,
      views: 1543,
      likes: 128,
      bookmarks: 67,
      tags: ["Music", "Gaming", "Atmospheric"],
      aiMatchScore: 88
    },
    {
      id: 3,
      title: "Photography Book: Urban Stories",
      description: "Documentary photography project capturing stories from different urban communities",
      status: "completed",
      progress: 100,
      collaborators: 6,
      deadline: "2024-04-01",
      category: "Photography",
      budget: 12000,
      roles: ["Lead Photographer", "Writer", "Editor", "Designer"],
      creator: {
        name: "Michael Torres",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
        verified: false,
        rating: 4.6
      },
      image: "https://images.unsplash.com/photo-1500673922987-e212871fec22?w=400",
      trending: false,
      featured: false,
      views: 987,
      likes: 89,
      bookmarks: 34,
      tags: ["Photography", "Documentary", "Urban"],
      aiMatchScore: 75
    },
    {
      id: 4,
      title: "Mobile App UI/UX Design",
      description: "Collaborative design of a revolutionary fintech mobile application",
      status: "recruiting",
      progress: 35,
      collaborators: 3,
      deadline: "2024-08-15",
      category: "Design",
      budget: 20000,
      roles: ["UI Designer", "UX Researcher", "Interaction Designer", "Prototyper"],
      creator: {
        name: "Emma Rodriguez",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
        verified: true,
        rating: 4.8
      },
      image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=400",
      trending: true,
      featured: true,
      views: 2890,
      likes: 234,
      bookmarks: 123,
      tags: ["UI/UX", "Mobile", "Fintech"],
      aiMatchScore: 94
    }
  ];

  const categories = ["all", "Art", "Music", "Photography", "Design", "Literature", "Technology"];
  const statuses = ["all", "recruiting", "active", "completed", "paused"];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'recruiting': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'paused': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <Clock className="h-4 w-4" />;
      case 'recruiting': return <Users className="h-4 w-4" />;
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      case 'paused': return <AlertCircle className="h-4 w-4" />;
      default: return <AlertCircle className="h-4 w-4" />;
    }
  };

  const filteredProjects = mockProjects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.creator.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || project.category === selectedCategory;
    const matchesStatus = selectedStatus === "all" || project.status === selectedStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const toggleLike = (id: number) => {
    setLikedProjects(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const toggleBookmark = (id: number) => {
    setBookmarkedProjects(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const trendingProjects = mockProjects.filter(project => project.trending);
  const featuredProjects = mockProjects.filter(project => project.featured);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Co-Creation Platform</h1>
              <p className="text-gray-600">Collaborate with other creators on innovative projects</p>
            </div>
            <Dialog open={showCreateProject} onOpenChange={setShowCreateProject}>
              <DialogTrigger asChild>
                <Button className="bg-purple-600 hover:bg-purple-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Project
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Create New Co-Creation Project</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="project-title">Project Title</Label>
                    <Input id="project-title" placeholder="Enter project title" />
                  </div>
                  <div>
                    <Label htmlFor="project-description">Description</Label>
                    <Textarea 
                      id="project-description" 
                      placeholder="Describe your project and what you're looking for in collaborators"
                      rows={4}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="category">Category</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="art">Art</SelectItem>
                          <SelectItem value="music">Music</SelectItem>
                          <SelectItem value="literature">Literature</SelectItem>
                          <SelectItem value="photography">Photography</SelectItem>
                          <SelectItem value="design">Design</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="budget">Budget (USD)</Label>
                      <Input id="budget" type="number" placeholder="0" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="roles">Required Roles</Label>
                    <Textarea 
                      id="roles" 
                      placeholder="List the roles you need (e.g., Artist, Designer, Developer)"
                      rows={3}
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setShowCreateProject(false)}>
                      Cancel
                    </Button>
                    <Button className="bg-purple-600 hover:bg-purple-700">
                      Create Project
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Enhanced Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search projects, creators, or skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>
                    {category === "all" ? "All Categories" : category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                {statuses.map(status => (
                  <SelectItem key={status} value={status}>
                    {status === "all" ? "All Status" : status.charAt(0).toUpperCase() + status.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="flex gap-2">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("grid")}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <Tabs defaultValue="browse" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="browse">Browse ({filteredProjects.length})</TabsTrigger>
            <TabsTrigger value="trending">Trending ({trendingProjects.length})</TabsTrigger>
            <TabsTrigger value="featured">Featured ({featuredProjects.length})</TabsTrigger>
            <TabsTrigger value="my-projects">My Projects</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
          </TabsList>

          <TabsContent value="browse" className="space-y-6">
            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project) => (
                  <Card key={project.id} className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
                    <div className="relative">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      <div className="absolute top-2 right-2 flex gap-1">
                        <Button 
                          size="sm" 
                          variant={likedProjects.includes(project.id) ? "default" : "secondary"}
                          className={`h-8 w-8 p-0 ${likedProjects.includes(project.id) ? "bg-red-500 hover:bg-red-600" : ""}`}
                          onClick={(e) => {
                            e.preventDefault();
                            toggleLike(project.id);
                          }}
                        >
                          <Heart className={`h-4 w-4 ${likedProjects.includes(project.id) ? "fill-white" : ""}`} />
                        </Button>
                        <Button 
                          size="sm" 
                          variant={bookmarkedProjects.includes(project.id) ? "default" : "secondary"}
                          className={`h-8 w-8 p-0 ${bookmarkedProjects.includes(project.id) ? "bg-purple-600 hover:bg-purple-700" : ""}`}
                          onClick={(e) => {
                            e.preventDefault();
                            toggleBookmark(project.id);
                          }}
                        >
                          <Bookmark className={`h-4 w-4 ${bookmarkedProjects.includes(project.id) ? "fill-white" : ""}`} />
                        </Button>
                      </div>
                      <div className="absolute bottom-2 left-2 flex gap-1">
                        <Badge className={`${getStatusColor(project.status)}`}>
                          <span className="flex items-center gap-1">
                            {getStatusIcon(project.status)}
                            {project.status}
                          </span>
                        </Badge>
                        {project.trending && (
                          <Badge className="bg-orange-600">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            Trending
                          </Badge>
                        )}
                        {project.featured && (
                          <Badge className="bg-green-600">
                            <Award className="h-3 w-3 mr-1" />
                            Featured
                          </Badge>
                        )}
                      </div>
                      
                      {/* AI Match Score */}
                      <div className="absolute top-2 left-2">
                        <Badge className="bg-gradient-to-r from-purple-500 to-blue-500">
                          <Zap className="h-3 w-3 mr-1" />
                          {project.aiMatchScore}% Match
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <Link to={`/co-creation/${project.id}`}>
                        <h3 className="font-semibold text-lg mb-2 group-hover:text-purple-600 transition-colors">
                          {project.title}
                        </h3>
                      </Link>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{project.description}</p>
                      
                      {/* Creator Info */}
                      <div className="flex items-center gap-2 mb-3">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={project.creator.avatar} />
                          <AvatarFallback>{project.creator.name[0]}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm text-gray-600">{project.creator.name}</span>
                        {project.creator.verified && (
                          <Award className="h-3 w-3 text-blue-500" />
                        )}
                        <div className="flex items-center gap-1 ml-auto">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-xs">{project.creator.rating}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500">Progress</span>
                          <span className="font-medium">{project.progress}%</span>
                        </div>
                        <Progress value={project.progress} className="h-2" />
                        
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4 text-gray-400" />
                            <span>{project.collaborators} collaborators</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4 text-gray-400" />
                            <span>{project.deadline}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-4 w-4 text-green-600" />
                            <span className="font-semibold text-green-600">${project.budget.toLocaleString()}</span>
                          </div>
                          <Badge variant="outline">{project.category}</Badge>
                        </div>
                        
                        <div className="pt-2">
                          <p className="text-xs text-gray-500 mb-2">Open roles:</p>
                          <div className="flex flex-wrap gap-1">
                            {project.roles.slice(0, 2).map((role, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {role}
                              </Badge>
                            ))}
                            {project.roles.length > 2 && (
                              <Badge variant="secondary" className="text-xs">
                                +{project.roles.length - 2} more
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <Link to={`/co-creation/${project.id}`}>
                        <Button className="w-full mt-4" variant="outline">
                          View Details
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              // List View
              <div className="space-y-4">
                {filteredProjects.map((project) => (
                  <Card key={project.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        <div className="relative">
                          <img 
                            src={project.image} 
                            alt={project.title}
                            className="w-32 h-24 object-cover rounded-lg flex-shrink-0"
                          />
                          <Badge className="absolute -top-2 -right-2 bg-gradient-to-r from-purple-500 to-blue-500">
                            <Zap className="h-3 w-3 mr-1" />
                            {project.aiMatchScore}%
                          </Badge>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <Link to={`/co-creation/${project.id}`}>
                                  <h3 className="font-semibold text-lg hover:text-purple-600 transition-colors">
                                    {project.title}
                                  </h3>
                                </Link>
                                <Badge className={`${getStatusColor(project.status)}`}>
                                  <span className="flex items-center gap-1">
                                    {getStatusIcon(project.status)}
                                    {project.status}
                                  </span>
                                </Badge>
                                {project.trending && (
                                  <Badge className="bg-orange-600">
                                    <TrendingUp className="h-3 w-3 mr-1" />
                                    Trending
                                  </Badge>
                                )}
                                {project.featured && (
                                  <Badge className="bg-green-600">
                                    <Award className="h-3 w-3 mr-1" />
                                    Featured
                                  </Badge>
                                )}
                              </div>
                              <p className="text-gray-600 text-sm mb-3">{project.description}</p>
                              <div className="flex items-center gap-4 text-sm text-gray-500 mb-2">
                                <div className="flex items-center gap-2">
                                  <Avatar className="h-5 w-5">
                                    <AvatarImage src={project.creator.avatar} />
                                    <AvatarFallback>{project.creator.name[0]}</AvatarFallback>
                                  </Avatar>
                                  <span>{project.creator.name}</span>
                                  {project.creator.verified && (
                                    <Award className="h-3 w-3 text-blue-500" />
                                  )}
                                </div>
                                <span className="flex items-center gap-1">
                                  <Users className="h-4 w-4" />
                                  {project.collaborators} collaborators
                                </span>
                                <span className="flex items-center gap-1">
                                  <Calendar className="h-4 w-4" />
                                  {project.deadline}
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Progress value={project.progress} className="flex-1 h-2" />
                                <span className="text-sm font-medium">{project.progress}%</span>
                              </div>
                            </div>
                            <div className="text-right ml-4">
                              <div className="flex items-center gap-1 mb-2">
                                <DollarSign className="h-4 w-4 text-green-600" />
                                <span className="font-semibold text-green-600">${project.budget.toLocaleString()}</span>
                              </div>
                              <Badge variant="outline" className="mb-2">{project.category}</Badge>
                              <div className="flex gap-1">
                                <Button 
                                  size="sm" 
                                  variant={likedProjects.includes(project.id) ? "default" : "outline"}
                                  className={`h-8 w-8 p-0 ${likedProjects.includes(project.id) ? "bg-red-500 hover:bg-red-600" : ""}`}
                                  onClick={() => toggleLike(project.id)}
                                >
                                  <Heart className={`h-4 w-4 ${likedProjects.includes(project.id) ? "fill-white" : ""}`} />
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant={bookmarkedProjects.includes(project.id) ? "default" : "outline"}
                                  className={`h-8 w-8 p-0 ${bookmarkedProjects.includes(project.id) ? "bg-purple-600 hover:bg-purple-700" : ""}`}
                                  onClick={() => toggleBookmark(project.id)}
                                >
                                  <Bookmark className={`h-4 w-4 ${bookmarkedProjects.includes(project.id) ? "fill-white" : ""}`} />
                                </Button>
                                <Link to={`/co-creation/${project.id}`}>
                                  <Button size="sm" variant="outline">
                                    View
                                  </Button>
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="trending" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trendingProjects.map((project) => (
                <Card key={project.id} className="group hover:shadow-lg transition-shadow cursor-pointer border-orange-200">
                  <div className="relative">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <Badge className="absolute top-2 left-2 bg-orange-600">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      Trending
                    </Badge>
                    <div className="absolute top-2 right-2 flex gap-1">
                      <Button 
                        size="sm" 
                        variant={likedProjects.includes(project.id) ? "default" : "secondary"}
                        className={`h-8 w-8 p-0 ${likedProjects.includes(project.id) ? "bg-red-500 hover:bg-red-600" : ""}`}
                        onClick={(e) => {
                          e.preventDefault();
                          toggleLike(project.id);
                        }}
                      >
                        <Heart className={`h-4 w-4 ${likedProjects.includes(project.id) ? "fill-white" : ""}`} />
                      </Button>
                      <Button 
                        size="sm" 
                        variant={bookmarkedProjects.includes(project.id) ? "default" : "secondary"}
                        className={`h-8 w-8 p-0 ${bookmarkedProjects.includes(project.id) ? "bg-purple-600 hover:bg-purple-700" : ""}`}
                        onClick={(e) => {
                          e.preventDefault();
                          toggleBookmark(project.id);
                        }}
                      >
                        <Bookmark className={`h-4 w-4 ${bookmarkedProjects.includes(project.id) ? "fill-white" : ""}`} />
                      </Button>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <Link to={`/co-creation/${project.id}`}>
                      <h3 className="font-semibold text-lg mb-2 group-hover:text-purple-600 transition-colors">
                        {project.title}
                      </h3>
                    </Link>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{project.description}</p>
                    
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4 text-green-600" />
                        <span className="font-semibold text-green-600">${project.budget.toLocaleString()}</span>
                      </div>
                      <Badge variant="outline">{project.category}</Badge>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm mb-3">
                      <span className="text-gray-500">Progress: {project.progress}%</span>
                      <span className="text-gray-500">{project.collaborators} collaborators</span>
                    </div>
                    
                    <Link to={`/co-creation/${project.id}`}>
                      <Button className="w-full" variant="outline">
                        View Details
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="featured" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuredProjects.map((project) => (
                <Card key={project.id} className="group hover:shadow-lg transition-shadow cursor-pointer border-green-200">
                  <div className="md:flex">
                    <div className="md:w-1/2 relative">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-48 md:h-full object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none"
                      />
                      <Badge className="absolute top-2 left-2 bg-green-600">
                        <Award className="h-3 w-3 mr-1" />
                        Featured
                      </Badge>
                    </div>
                    <div className="md:w-1/2 p-4">
                      <Link to={`/co-creation/${project.id}`}>
                        <h3 className="font-semibold text-lg mb-2 group-hover:text-purple-600 transition-colors">
                          {project.title}
                        </h3>
                      </Link>
                      <p className="text-gray-600 text-sm mb-3">{project.description}</p>
                      
                      <div className="flex items-center gap-2 mb-3">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={project.creator.avatar} />
                          <AvatarFallback>{project.creator.name[0]}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm text-gray-600">{project.creator.name}</span>
                        {project.creator.verified && (
                          <Award className="h-3 w-3 text-blue-500" />
                        )}
                      </div>
                      
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-4 w-4 text-green-600" />
                          <span className="font-semibold text-green-600">${project.budget.toLocaleString()}</span>
                        </div>
                        <Badge variant="outline">{project.category}</Badge>
                      </div>
                      
                      <div className="flex gap-1 mb-3">
                        <Button 
                          size="sm" 
                          variant={likedProjects.includes(project.id) ? "default" : "outline"}
                          className={`h-8 w-8 p-0 ${likedProjects.includes(project.id) ? "bg-red-500 hover:bg-red-600" : ""}`}
                          onClick={() => toggleLike(project.id)}
                        >
                          <Heart className={`h-4 w-4 ${likedProjects.includes(project.id) ? "fill-white" : ""}`} />
                        </Button>
                        <Button 
                          size="sm" 
                          variant={bookmarkedProjects.includes(project.id) ? "default" : "outline"}
                          className={`h-8 w-8 p-0 ${bookmarkedProjects.includes(project.id) ? "bg-purple-600 hover:bg-purple-700" : ""}`}
                          onClick={() => toggleBookmark(project.id)}
                        >
                          <Bookmark className={`h-4 w-4 ${bookmarkedProjects.includes(project.id) ? "fill-white" : ""}`} />
                        </Button>
                        <Link to={`/co-creation/${project.id}`} className="flex-1">
                          <Button size="sm" variant="outline" className="w-full">
                            View Details
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="my-projects">
            <Card>
              <CardHeader>
                <CardTitle>My Projects</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Your created and joined projects will appear here.</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="templates">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-purple-100 rounded-lg">
                      <FileText className="h-6 w-6 text-purple-600" />
                    </div>
                    <h3 className="font-semibold">Creative Agency Project</h3>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">
                    Template for marketing campaigns and brand collaborations
                  </p>
                  <Button variant="outline" className="w-full">Use Template</Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <Users className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="font-semibold">Artist Collaboration</h3>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">
                    Template for joint artwork creation and exhibitions
                  </p>
                  <Button variant="outline" className="w-full">Use Template</Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-green-100 rounded-lg">
                      <Star className="h-6 w-6 text-green-600" />
                    </div>
                    <h3 className="font-semibold">Product Development</h3>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">
                    Template for co-branded product creation and launch
                  </p>
                  <Button variant="outline" className="w-full">Use Template</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="workspace">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Collaboration Workspace
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card>
                    <CardContent className="p-4">
                      <h4 className="font-medium mb-2">File Sharing</h4>
                      <p className="text-sm text-gray-600 mb-3">
                        Upload and share project files with your team
                      </p>
                      <Button variant="outline" size="sm">
                        <Share2 className="h-4 w-4 mr-2" />
                        Manage Files
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <h4 className="font-medium mb-2">Team Chat</h4>
                      <p className="text-sm text-gray-600 mb-3">
                        Communicate with your collaborators in real-time
                      </p>
                      <Button variant="outline" size="sm">
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Open Chat
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <h4 className="font-medium mb-2">Video Calls</h4>
                      <p className="text-sm text-gray-600 mb-3">
                        Schedule and join video meetings with your team
                      </p>
                      <Button variant="outline" size="sm">
                        <Video className="h-4 w-4 mr-2" />
                        Start Call
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default CoCreation;
