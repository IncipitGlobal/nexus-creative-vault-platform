
import { Navigation } from "@/components/Navigation";

const Register = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Register IP</h1>
          <p className="text-gray-600">Protect your creative work with our IP registration system</p>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-8 text-center">
          <h2 className="text-xl font-semibold mb-4">IP Registration Coming Soon</h2>
          <p className="text-gray-600">Register your copyrights, trademarks, and creative assets with blockchain verification.</p>
        </div>
      </main>
    </div>
  );
};

export default Register;
