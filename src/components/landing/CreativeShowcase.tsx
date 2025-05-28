
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function CreativeShowcase() {
  const showcaseItems = [
    {
      type: "Photography",
      title: "Urban Landscapes Collection",
      creator: "Sarah Chen",
      value: "$2,450",
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400",
      tags: ["Commercial Use", "Exclusive"]
    },
    {
      type: "Illustration",
      title: "Digital Art Series",
      creator: "Marcus Rivera",
      value: "$1,800",
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400",
      tags: ["NFT", "Limited Edition"]
    },
    {
      type: "Music",
      title: "Ambient Soundscapes",
      creator: "Luna Studios",
      value: "$3,200",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400",
      tags: ["Royalty Free", "Commercial"]
    },
    {
      type: "Brand Design",
      title: "Logo Package Suite",
      creator: "Design Collective",
      value: "$5,500",
      image: "https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=400",
      tags: ["Trademark", "Exclusive"]
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
            Creative Portfolio Showcase
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover amazing creative works from our community of artists, photographers, designers, and creators from around the world.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {showcaseItems.map((item, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant="secondary" className="bg-white/90 text-gray-800">
                    {item.type}
                  </Badge>
                </div>
                <div className="absolute top-3 right-3">
                  <Badge className="bg-green-600 text-white">
                    {item.value}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="font-bold text-lg mb-2 text-gray-900">{item.title}</h3>
                <p className="text-gray-600 mb-3">by {item.creator}</p>
                <div className="flex flex-wrap gap-1">
                  {item.tags.map((tag, tagIndex) => (
                    <Badge key={tagIndex} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
