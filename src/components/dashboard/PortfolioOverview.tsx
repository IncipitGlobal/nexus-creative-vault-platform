
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Image, Music, Video, Palette } from "lucide-react";

export function PortfolioOverview() {
  const portfolioItems = [
    {
      id: 1,
      title: "Digital Art Collection",
      type: "Copyright",
      category: "Visual Art",
      status: "Registered",
      value: "$12,500",
      icon: Palette,
      color: "bg-purple-100 text-purple-600"
    },
    {
      id: 2,
      title: "Photography Portfolio",
      type: "Copyright",
      category: "Photography",
      status: "Registered",
      value: "$8,750",
      icon: Image,
      color: "bg-blue-100 text-blue-600"
    },
    {
      id: 3,
      title: "Brand Logo Suite",
      type: "Trademark",
      category: "Brand Design",
      status: "Pending",
      value: "$15,200",
      icon: FileText,
      color: "bg-green-100 text-green-600"
    },
    {
      id: 4,
      title: "Music Compositions",
      type: "Copyright",
      category: "Audio",
      status: "Registered",
      value: "$6,300",
      icon: Music,
      color: "bg-orange-100 text-orange-600"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Registered":
        return "bg-green-100 text-green-800";
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Portfolio Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {portfolioItems.map((item) => (
            <div key={item.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className={`p-2 rounded-lg ${item.color}`}>
                  <item.icon className="h-5 w-5" />
                </div>
                <Badge className={getStatusColor(item.status)}>
                  {item.status}
                </Badge>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
              <p className="text-sm text-gray-600 mb-2">{item.category} • {item.type}</p>
              <p className="text-lg font-bold text-gray-900">{item.value}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
