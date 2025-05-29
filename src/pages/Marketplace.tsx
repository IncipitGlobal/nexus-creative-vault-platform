import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Navigation } from "@/components/Navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Eye, Heart } from "lucide-react";

const Marketplace = () => {
  const listings = [
    {
      id: "1",
      title: "Digital Art Collection - Abstract Series",
      price: "$15,000",
      category: "Digital Art",
      rating: 4.8,
      views: 1250,
      likes: 89,
      seller: "ArtistStudio",
      thumbnail: "/placeholder.svg"
    },
    {
      id: "2",
      title: "Mobile App UI Design Patent",
      price: "$8,500",
      category: "Design Patent",
      rating: 4.9,
      views: 890,
      likes: 67,
      seller: "TechDesign Co",
      thumbnail: "/placeholder.svg"
    },
    {
      id: "3",
      title: "Music Composition Rights",
      price: "$12,000",
      category: "Music IP",
      rating: 4.7,
      views: 2100,
      likes: 156,
      seller: "SoundWave Studios",
      thumbnail: "/placeholder.svg"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      <Navigation />
      
      <main className="pt-20">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">
              IP Marketplace
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover, buy, and sell intellectual property assets in a secure, global marketplace
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {listings.map((listing) => (
              <Card key={listing.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="p-0">
                  <img 
                    src={listing.thumbnail} 
                    alt={listing.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary">{listing.category}</Badge>
                    <div className="text-2xl font-bold text-green-600">{listing.price}</div>
                  </div>
                  
                  <CardTitle className="text-lg mb-2 line-clamp-2">
                    {listing.title}
                  </CardTitle>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>by {listing.seller}</span>
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-400 mr-1" />
                        {listing.rating}
                      </div>
                      <div className="flex items-center">
                        <Eye className="h-4 w-4 mr-1" />
                        {listing.views}
                      </div>
                      <div className="flex items-center">
                        <Heart className="h-4 w-4 mr-1" />
                        {listing.likes}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button className="flex-1">View Details</Button>
                    <Button variant="outline">
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Marketplace;
