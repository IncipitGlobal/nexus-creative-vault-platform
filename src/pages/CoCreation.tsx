
import { useState } from "react";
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
  Star
} from "lucide-react";

const CoCreation = () => {
  const [showCreateProject, setShowCreateProject] = useState(false);

  // Mock data for projects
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
      creator: "Alex Chen",
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400"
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
      creator: "Sarah Johnson",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400"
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
      creator: "Michael Torres",
      image: "https://images.unsplash.com/photo-1500673922987-e212871fec22?w=400"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'recruiting': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <Clock className="h-4 w-4" />;
      case 'recruiting': return <Users className="h-4 w-4" />;
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      default: return <AlertCircle className="h-4 w-4" />;
    }
  };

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

        <Tabs defaultValue="browse" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="browse">Browse Projects</TabsTrigger>
            <TabsTrigger value="my-projects">My Projects</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="workspace">Workspace</TabsTrigger>
          </TabsList>

          <TabsContent value="browse" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Available Projects</h2>
              <div className="flex gap-2">
                <Select defaultValue="all">
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="recruiting">Recruiting</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="all">
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Filter by category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="art">Art</SelectItem>
                    <SelectItem value="music">Music</SelectItem>
                    <SelectItem value="photography">Photography</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockProjects.map((project) => (
                <Card key={project.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="relative">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <Badge className={`absolute top-2 right-2 ${getStatusColor(project.status)}`}>
                      <span className="flex items-center gap-1">
                        {getStatusIcon(project.status)}
                        {project.status}
                      </span>
                    </Badge>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg mb-2">{project.title}</h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{project.description}</p>
                    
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
                          <span className="font-semibold text-green-600">${project.budget}</span>
                        </div>
                        <Badge variant="outline">{project.category}</Badge>
                      </div>
                      
                      <div className="pt-2">
                        <p className="text-xs text-gray-500 mb-2">Roles needed:</p>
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
                    
                    <Button className="w-full mt-4" variant="outline">
                      View Details
                    </Button>
                  </CardContent>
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
