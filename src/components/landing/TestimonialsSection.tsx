
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Alexandra Martinez",
      role: "Professional Photographer",
      company: "Martinez Studios",
      content: "IGL Nexus has revolutionized how I protect and monetize my photography. The AI valuation feature helped me price my work 40% higher than before.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b17c?w=80"
    },
    {
      name: "David Kim",
      role: "Creative Director",
      company: "Zenith Brand Agency",
      content: "The co-creation tools are incredible. We've collaborated with 15+ artists on client projects, and the automated agreements save us hours of legal work.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80"
    },
    {
      name: "Maria Santos",
      role: "Museum Curator",
      company: "Contemporary Arts Museum",
      content: "Perfect for institutional use. We've registered our entire digital collection and the bulk tools made the process seamless. Highly recommended.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80"
    },
    {
      name: "James Wright",
      role: "Music Producer",
      company: "Wright Sound Productions",
      content: "The marketplace integration is fantastic. I've licensed over 50 tracks this year, and the automated royalty system ensures I never miss a payment.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
            Trusted by Creative Professionals
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of artists, brands, and institutions who rely on IGL Nexus for their intellectual property management needs.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="h-full hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 flex-grow italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                    <p className="text-sm text-gray-500">{testimonial.company}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
