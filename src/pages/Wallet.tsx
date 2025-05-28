
import { Navigation } from "@/components/Navigation";

const Wallet = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Wallet</h1>
          <p className="text-gray-600">Manage your digital currency and transaction history</p>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-8 text-center">
          <h2 className="text-xl font-semibold mb-4">Wallet Coming Soon</h2>
          <p className="text-gray-600">Track your earnings, credits, and manage payments seamlessly.</p>
        </div>
      </main>
    </div>
  );
};

export default Wallet;
