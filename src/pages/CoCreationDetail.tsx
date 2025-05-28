
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Heart, 
  Bookmark, 
  Share2, 
  Users, 
  Calendar, 
  MapPin, 
  DollarSign, 
  Eye, 
  MessageCircle,
  Star,
  Clock,
  CheckCircle,
  AlertCircle,
  Video,
  FileText,
  Upload,
  Send,
  Award,
  Target,
  TrendingUp,
  Zap
} from "lucide-react";

const CoCreationDetail = () => {
  const { id } = useParams();
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [message, setMessage] = useState("");
  const [showJoinModal, setShowJoinModal] = useState(false);

  // Mock detailed project data
  const projectData = {
    id: 1,
    title: "Digital Art Collection: Future Cities",
    description: "Collaborative project to create a series of futuristic cityscape illustrations that blend traditional art techniques with cutting-edge digital innovation. We're looking for passionate artists who can contribute unique perspectives on urban development, sustainability, and the future of human habitation.",
    creator: {
      name: "Alex Chen",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
      bio: "Lead Digital Artist with 10+ years experience",
      rating: 4.9,
      projectsCompleted: 23,
      verified: true
    },
    status: "recruiting",
    progress: 25,
    collaborators: [
      {
        id: 1,
        name: "Sarah Johnson",
        role: "3D Modeler",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100",
        status: "active"
      },
      {
        id: 2,
        name: "Mike Torres",
        role: "Concept Designer",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
        status: "active"
      }
    ],
    deadline: "2024-06-15",
    category: "Art",
    budget: 15000,
    currentBudgetUsed: 3750,
    openRoles: [
      {
        role: "Lead Artist",
        description: "Oversee artistic direction and quality control",
        skills: ["Digital Painting", "Art Direction", "Team Leadership"],
        compensation: "$5000",
        timeCommitment: "20-25 hours/week"
      },
      {
        role: "Project Manager",
        description: "Coordinate timelines and communication",
        skills: ["Project Management", "Communication", "Agile"],
        compensation: "$3000",
        timeCommitment: "15-20 hours/week"
      }
    ],
    images: [
      "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800",
      "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800",
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800"
    ],
    views: 2156,
    likes: 167,
    bookmarks: 45,
    tags: ["Digital Art", "Collaboration", "Future Cities", "3D", "Illustration"],
    milestones: [
      {
        id: 1,
        title: "Concept Development",
        description: "Initial concept sketches and style guide",
        dueDate: "2024-04-15",
        status: "completed",
        progress: 100
      },
      {
        id: 2,
        title: "First Draft Artworks",
        description: "Complete 10 initial digital paintings",
        dueDate: "2024-05-01",
        status: "in-progress",
        progress: 60
      },
      {
        id: 3,
        title: "Refinement Phase",
        description: "Polish and refine all artworks",
        dueDate: "2024-05-30",
        status: "pending",
        progress: 0
      }
    ],
    recentActivity: [
      {
        id: 1,
        user: "Sarah Johnson",
        action: "uploaded new concept sketches",
        time: "2 hours ago"
      },
      {
        id: 2,
        user: "Mike Torres",
        action: "completed milestone review",
        time: "1 day ago"
      },
      {
        id: 3,
        user: "Alex Chen",
        action: "approved design direction",
        time: "2 days ago"
      }
    ],
    aiInsights: {
      successProbability: 92,
      marketPotential: "High",
      teamCompatibility: "Excellent",
      riskFactors: ["Timeline pressure", "Budget constraints"]
    }
  };

  const [currentImage, setCurrentImage] = useState(0);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-gray-100 text-gray-800';
      case 'recruiting': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      case 'in-progress': return <Clock className="h-4 w-4" />;
      case 'pending': return <AlertCircle className="h-4 w-4" />;
      case 'recruiting': return <Users className="h-4 w-4" />;
      default: return <AlertCircle className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm text-gray-600">
          <Link to="/" className="hover:text-purple-600">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/co-creation" className="hover:text-purple-600">Co-Creation</Link>
          <span className="mx-2">/</span>
          <span>{projectData.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Project Header */}
            <Card>
              <CardContent className="p-0">
                <div className="relative">
                  <img 
                    src={projectData.images[currentImage]} 
                    alt={projectData.title}
                    className="w-full h-64 object-cover rounded-t-lg"
                  />
                  <div className="absolute top-4 right-4 flex gap-2">
                    <Button 
                      size="sm" 
                      variant={isLiked ? "default" : "secondary"}
                      onClick={() => setIsLiked(!isLiked)}
                      className={isLiked ? "bg-red-500 hover:bg-red-600" : ""}
                    >
                      <Heart className={`h-4 w-4 ${isLiked ? "fill-white" : ""}`} />
                    </Button>
                    <Button 
                      size="sm" 
                      variant={isBookmarked ? "default" : "secondary"}
                      onClick={() => setIsBookmarked(!isBookmarked)}
                      className={isBookmarked ? "bg-purple-600 hover:bg-purple-700" : ""}
                    >
                      <Bookmark className={`h-4 w-4 ${isBookmarked ? "fill-white" : ""}`} />
                    </Button>
                    <Button size="sm" variant="secondary">
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <Badge className={`absolute bottom-4 left-4 ${getStatusColor(projectData.status)}`}>
                    {getStatusIcon(projectData.status)}
                    <span className="ml-1">{projectData.status}</span>
                  </Badge>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h1 className="text-2xl font-bold mb-2">{projectData.title}</h1>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Eye className="h-4 w-4" />
                          {projectData.views} views
                        </span>
                        <span className="flex items-center gap-1">
                          <Heart className="h-4 w-4" />
                          {projectData.likes} likes
                        </span>
                        <span className="flex items-center gap-1">
                          <Bookmark className="h-4 w-4" />
                          {projectData.bookmarks} bookmarks
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {projectData.collaborators.length} collaborators
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600 mb-1">
                        ${projectData.budget.toLocaleString()}
                      </div>
                      <p className="text-sm text-gray-600">Total Budget</p>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-6">{projectData.description}</p>

                  {/* Progress Section */}
                  <div className="bg-purple-50 p-4 rounded-lg mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-purple-800">Project Progress</h4>
                      <span className="text-purple-800 font-bold">{projectData.progress}%</span>
                    </div>
                    <Progress value={projectData.progress} className="mb-2" />
                    <div className="flex justify-between text-sm text-purple-700">
                      <span>Started: Jan 15, 2024</span>
                      <span>Due: {projectData.deadline}</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {projectData.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary">{tag}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* AI Insights */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-purple-600" />
                  AI Project Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-1">
                      {projectData.aiInsights.successProbability}%
                    </div>
                    <p className="text-sm text-gray-600">Success Probability</p>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-blue-600 mb-1">
                      {projectData.aiInsights.marketPotential}
                    </div>
                    <p className="text-sm text-gray-600">Market Potential</p>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-purple-600 mb-1">
                      {projectData.aiInsights.teamCompatibility}
                    </div>
                    <p className="text-sm text-gray-600">Team Compatibility</p>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
                  <h5 className="font-medium text-yellow-800 mb-2">Risk Factors to Consider:</h5>
                  <ul className="text-sm text-yellow-700">
                    {projectData.aiInsights.riskFactors.map((risk, index) => (
                      <li key={index}>• {risk}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Detailed Tabs */}
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="team">Team</TabsTrigger>
                <TabsTrigger value="milestones">Milestones</TabsTrigger>
                <TabsTrigger value="activity">Activity</TabsTrigger>
                <TabsTrigger value="files">Files</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Project Details</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3">Budget Breakdown</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Total Budget:</span>
                            <span className="font-semibold">${projectData.budget.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Used:</span>
                            <span className="text-red-600">${projectData.currentBudgetUsed.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Remaining:</span>
                            <span className="text-green-600">${(projectData.budget - projectData.currentBudgetUsed).toLocaleString()}</span>
                          </div>
                        </div>
                        <Progress 
                          value={(projectData.currentBudgetUsed / projectData.budget) * 100} 
                          className="mt-3" 
                        />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-3">Key Information</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Category:</span>
                            <Badge variant="outline">{projectData.category}</Badge>
                          </div>
                          <div className="flex justify-between">
                            <span>Deadline:</span>
                            <span>{projectData.deadline}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Status:</span>
                            <Badge className={getStatusColor(projectData.status)}>
                              {projectData.status}
                            </Badge>
                          </div>
                          <div className="flex justify-between">
                            <span>Open Roles:</span>
                            <span className="font-semibold">{projectData.openRoles.length}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="team" className="space-y-4">
                <div className="grid gap-4">
                  {/* Current Team Members */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Current Team Members</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {/* Project Creator */}
                        <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                          <Avatar>
                            <AvatarImage src={projectData.creator.avatar} />
                            <AvatarFallback>{projectData.creator.name[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold">{projectData.creator.name}</span>
                              <Badge variant="outline">Project Lead</Badge>
                              {projectData.creator.verified && (
                                <Award className="h-4 w-4 text-blue-500" />
                              )}
                            </div>
                            <p className="text-sm text-gray-600">{projectData.creator.bio}</p>
                          </div>
                        </div>

                        {/* Collaborators */}
                        {projectData.collaborators.map((collaborator) => (
                          <div key={collaborator.id} className="flex items-center gap-3 p-3 border rounded-lg">
                            <Avatar>
                              <AvatarImage src={collaborator.avatar} />
                              <AvatarFallback>{collaborator.name[0]}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <span className="font-medium">{collaborator.name}</span>
                                <Badge variant="secondary">{collaborator.role}</Badge>
                              </div>
                              <div className="flex items-center gap-1 mt-1">
                                <div className={`w-2 h-2 rounded-full ${collaborator.status === 'active' ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                                <span className="text-sm text-gray-600 capitalize">{collaborator.status}</span>
                              </div>
                            </div>
                            <Button size="sm" variant="outline">
                              <MessageCircle className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Open Roles */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Open Positions</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {projectData.openRoles.map((role, index) => (
                          <div key={index} className="border rounded-lg p-4">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h4 className="font-semibold">{role.role}</h4>
                                <p className="text-sm text-gray-600">{role.description}</p>
                              </div>
                              <div className="text-right">
                                <div className="font-semibold text-green-600">{role.compensation}</div>
                                <div className="text-sm text-gray-600">{role.timeCommitment}</div>
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-1 mb-3">
                              {role.skills.map((skill, i) => (
                                <Badge key={i} variant="outline" className="text-xs">{skill}</Badge>
                              ))}
                            </div>
                            <Button size="sm" onClick={() => setShowJoinModal(true)}>
                              Apply for Role
                            </Button>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="milestones" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Project Milestones</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {projectData.milestones.map((milestone) => (
                        <div key={milestone.id} className="border rounded-lg p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="font-semibold">{milestone.title}</h4>
                                <Badge className={getStatusColor(milestone.status)}>
                                  {getStatusIcon(milestone.status)}
                                  <span className="ml-1">{milestone.status}</span>
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-600 mb-2">{milestone.description}</p>
                              <p className="text-sm text-gray-500">Due: {milestone.dueDate}</p>
                            </div>
                            <div className="text-right min-w-[100px]">
                              <div className="text-lg font-semibold">{milestone.progress}%</div>
                              <Progress value={milestone.progress} className="w-20" />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="activity" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {projectData.recentActivity.map((activity) => (
                        <div key={activity.id} className="flex items-start gap-3 pb-3 border-b last:border-b-0">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>{activity.user[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <p className="text-sm">
                              <span className="font-medium">{activity.user}</span> {activity.action}
                            </p>
                            <p className="text-xs text-gray-500">{activity.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="files" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Project Files</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8">
                      <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 mb-4">No files uploaded yet</p>
                      <Button variant="outline">
                        <Upload className="h-4 w-4 mr-2" />
                        Upload Files
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Dialog open={showJoinModal} onOpenChange={setShowJoinModal}>
                  <DialogTrigger asChild>
                    <Button className="w-full bg-purple-600 hover:bg-purple-700">
                      <Users className="h-4 w-4 mr-2" />
                      Join Project
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Apply to Join Project</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium">Why do you want to join?</label>
                        <Textarea 
                          placeholder="Tell us about your interest and relevant experience..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Portfolio Link (optional)</label>
                        <Input placeholder="https://your-portfolio.com" />
                      </div>
                      <Button className="w-full">
                        <Send className="h-4 w-4 mr-2" />
                        Send Application
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
                
                <Button variant="outline" className="w-full">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Contact Team
                </Button>
                
                <Button variant="outline" className="w-full">
                  <Video className="h-4 w-4 mr-2" />
                  Schedule Call
                </Button>
              </CardContent>
            </Card>

            {/* Project Creator */}
            <Card>
              <CardHeader>
                <CardTitle>Project Creator</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3 mb-4">
                  <Avatar>
                    <AvatarImage src={projectData.creator.avatar} />
                    <AvatarFallback>{projectData.creator.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{projectData.creator.name}</span>
                      {projectData.creator.verified && (
                        <Award className="h-4 w-4 text-blue-500" />
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{projectData.creator.rating}</span>
                    </div>
                  </div>
                </div>
                
                <div className="text-sm text-gray-600 mb-4">
                  {projectData.creator.projectsCompleted} projects completed
                </div>
                
                <Button variant="outline" className="w-full">
                  View Profile
                </Button>
              </CardContent>
            </Card>

            {/* Project Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Project Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status</span>
                    <Badge className={getStatusColor(projectData.status)}>
                      {projectData.status}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-semibold">{projectData.progress}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Team Size</span>
                    <span>{projectData.collaborators.length + 1} members</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Open Roles</span>
                    <span>{projectData.openRoles.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Deadline</span>
                    <span>{projectData.deadline}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CoCreationDetail;
