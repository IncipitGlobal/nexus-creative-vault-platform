
import { Navigation } from "@/components/Navigation";

const IPBrowser = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">IP Browser</h1>
          <p className="text-gray-600">Discover and explore intellectual property from creators worldwide</p>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-8 text-center">
          <h2 className="text-xl font-semibold mb-4">IP Browser Coming Soon</h2>
          <p className="text-gray-600">Browse through thousands of registered intellectual property assets.</p>
        </div>
      </main>
    </div>
  );
};

export default IPBrowser;
