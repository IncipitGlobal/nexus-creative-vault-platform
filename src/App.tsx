import React from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import IPBrowser from "./pages/IPBrowser";
import IPDetail from "./pages/IPDetail";
import IPUniverseHub from "./pages/IPUniverseHub";
import CoCreation from "./pages/CoCreation";
import CoCreationDetail from "./pages/CoCreationDetail";
import Marketplace from "./pages/Marketplace";
import Blog from "./pages/Blog";
import BlogArticle from "./pages/BlogArticle";
import Wallet from "./pages/Wallet";
import Register from "./pages/Register";
import Contact from "./pages/Contact";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import NotFound from "./pages/NotFound";
import BusinessTools from "./pages/BusinessTools";
import ManufacturingTools from "./pages/ManufacturingTools";
import InvoiceSystem from "./pages/InvoiceSystem";
import ProposalGenerator from "./pages/ProposalGenerator";
import Auth from "./pages/Auth";
import BackendDashboard from "./pages/BackendDashboard";
import AdminPanel from "./pages/AdminPanel";
import Pricing from "./pages/Pricing";
import TenderDiscovery from "./pages/TenderDiscovery";
import IPListingPage from './pages/IPListingPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <Router>
          <div className="min-h-screen bg-background">
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/ip-browser" element={<IPBrowser />} />
              <Route path="/ip/:id" element={<IPDetail />} />
              <Route path="/ip-universe" element={<IPUniverseHub />} />
              <Route path="/co-creation" element={<CoCreation />} />
              <Route path="/co-creation/:id" element={<CoCreationDetail />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<BlogArticle />} />
              <Route path="/wallet" element={<Wallet />} />
              <Route path="/register" element={<Register />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/business-tools" element={<BusinessTools />} />
              <Route path="/business-tools/manufacturing" element={<ManufacturingTools />} />
              <Route path="/business-tools/invoices" element={<InvoiceSystem />} />
              <Route path="/business-tools/proposals" element={<ProposalGenerator />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/backend-dashboard" element={<BackendDashboard />} />
              <Route path="/admin" element={<AdminPanel />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/tender-discovery" element={<TenderDiscovery />} />
              <Route path="/ip-listing" element={<IPListingPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </Router>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
