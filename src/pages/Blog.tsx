
import { Navigation } from "@/components/Navigation";

const Blog = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Blog</h1>
          <p className="text-gray-600">Latest insights, tutorials, and updates from the creative IP world</p>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-8 text-center">
          <h2 className="text-xl font-semibold mb-4">Blog Coming Soon</h2>
          <p className="text-gray-600">Stay updated with the latest trends in intellectual property and creative collaboration.</p>
        </div>
      </main>
    </div>
  );
};

export default Blog;
