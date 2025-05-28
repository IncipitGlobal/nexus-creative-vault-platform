
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, FileText, Users, DollarSign, Settings, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export function QuickActions() {
  const actions = [
    {
      title: "Register New IP",
      description: "Protect your latest creative work",
      icon: Plus,
      color: "bg-purple-600 hover:bg-purple-700",
      href: "/register"
    },
    {
      title: "Mint Certificate",
      description: "Generate digital proof of ownership",
      icon: FileText,
      color: "bg-blue-600 hover:bg-blue-700",
      href: "/certificates"
    },
    {
      title: "Create Proposal",
      description: "Send licensing proposal to clients",
      icon: Mail,
      color: "bg-green-600 hover:bg-green-700",
      href: "/proposals"
    },
    {
      title: "Start Collaboration",
      description: "Invite others to co-create",
      icon: Users,
      color: "bg-orange-600 hover:bg-orange-700",
      href: "/co-creation"
    }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="h-5 w-5" />
          Quick Actions
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {actions.map((action, index) => (
          <Link key={index} to={action.href}>
            <Button 
              className={`w-full justify-start h-auto p-4 ${action.color}`}
              variant="default"
            >
              <div className="flex items-center">
                <action.icon className="h-5 w-5 mr-3" />
                <div className="text-left">
                  <div className="font-medium">{action.title}</div>
                  <div className="text-xs opacity-90">{action.description}</div>
                </div>
              </div>
            </Button>
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
