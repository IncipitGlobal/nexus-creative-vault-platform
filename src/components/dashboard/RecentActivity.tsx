
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, FileText, Users, DollarSign } from "lucide-react";

export function RecentActivity() {
  const activities = [
    {
      id: 1,
      type: "registration",
      title: "New copyright registered",
      description: "Digital artwork 'Sunset Dreams' successfully registered",
      time: "2 hours ago",
      icon: FileText,
      color: "text-blue-600"
    },
    {
      id: 2,
      type: "collaboration",
      title: "Collaboration request received",
      description: "Sarah Chen invited you to co-create a music project",
      time: "5 hours ago",
      icon: Users,
      color: "text-purple-600"
    },
    {
      id: 3,
      type: "sale",
      title: "License sold",
      description: "Your photo 'Urban Landscape' was licensed for $250",
      time: "1 day ago",
      icon: DollarSign,
      color: "text-green-600"
    },
    {
      id: 4,
      type: "registration",
      title: "Trademark application submitted",
      description: "Brand logo for 'Creative Studio' under review",
      time: "2 days ago",
      icon: FileText,
      color: "text-blue-600"
    }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <activity.icon className={`h-5 w-5 mt-0.5 ${activity.color}`} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                <p className="text-sm text-gray-500">{activity.description}</p>
                <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
