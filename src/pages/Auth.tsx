
import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, Shield, Star, Users, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Auth = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    rememberMe: false
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Authentication Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {isSignUp ? 'Create Account' : 'Welcome Back'}
            </h1>
            <p className="text-gray-600">
              {isSignUp ? 'Join thousands of creators protecting their IP' : 'Sign in to your IGL Nexus account'}
            </p>
          </div>

          {/* Toggle Buttons */}
          <div className="flex bg-gray-200 rounded-lg p-1 mb-6">
            <button
              onClick={() => setIsSignUp(false)}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                !isSignUp ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setIsSignUp(true)}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                isSignUp ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Social Login */}
          <div className="space-y-3 mb-6">
            <Button variant="outline" className="w-full" size="lg">
              <img src="/placeholder.svg" alt="Google" className="w-5 h-5 mr-2" />
              Continue with Google
            </Button>
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" size="lg">
                <img src="/placeholder.svg" alt="LinkedIn" className="w-5 h-5 mr-2" />
                LinkedIn
              </Button>
              <Button variant="outline" size="lg">
                <img src="/placeholder.svg" alt="Apple" className="w-5 h-5 mr-2" />
                Apple
              </Button>
            </div>
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-gray-50 text-gray-500">Or continue with email</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="pl-10 pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {isSignUp && (
              <div>
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="pl-10"
                    required
                  />
                </div>
              </div>
            )}

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleInputChange}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-600">Remember me</span>
              </label>
              {!isSignUp && (
                <button type="button" className="text-sm text-blue-600 hover:text-blue-500">
                  Forgot password?
                </button>
              )}
            </div>

            <Button type="submit" className="w-full" size="lg">
              {isSignUp ? 'Create Account' : 'Sign In'}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-blue-600 hover:text-blue-500 font-medium"
            >
              {isSignUp ? 'Sign in' : 'Sign up'}
            </button>
          </p>
        </div>
      </div>

      {/* Right Side - Promotional Content */}
      <div className="flex-1 bg-gradient-to-br from-blue-600 to-purple-700 text-white p-8 flex flex-col justify-center">
        <div className="max-w-lg">
          <h2 className="text-4xl font-bold mb-6">Welcome to IGL Nexus Backend</h2>
          <p className="text-xl mb-8 text-blue-100">
            The ultimate platform for managing your creative IP portfolio and maximizing its value.
          </p>

          {/* Key Benefits */}
          <div className="space-y-4 mb-8">
            <div className="flex items-center">
              <Shield className="h-6 w-6 mr-3 text-blue-200" />
              <span>Manage Your Creative IP Portfolio</span>
            </div>
            <div className="flex items-center">
              <TrendingUp className="h-6 w-6 mr-3 text-blue-200" />
              <span>Track Market Valuations in Real-Time</span>
            </div>
            <div className="flex items-center">
              <Users className="h-6 w-6 mr-3 text-blue-200" />
              <span>Collaborate on Co-Branded Projects</span>
            </div>
            <div className="flex items-center">
              <Mail className="h-6 w-6 mr-3 text-blue-200" />
              <span>Generate Professional Invoices & Proposals</span>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 gap-6 mb-8">
            <div className="text-center">
              <div className="text-3xl font-bold">50K+</div>
              <div className="text-blue-200">Active Creators</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">$2M+</div>
              <div className="text-blue-200">IP Value Managed</div>
            </div>
          </div>

          {/* Testimonial */}
          <Card className="bg-white/10 border-white/20 backdrop-blur">
            <CardContent className="p-6">
              <div className="flex items-center mb-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-sm text-blue-100 mb-3">
                "IGL Nexus transformed how I manage my creative portfolio. The valuation tools helped me negotiate better deals."
              </p>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-300 rounded-full mr-3"></div>
                <div>
                  <div className="font-medium">Sarah Chen</div>
                  <div className="text-xs text-blue-200">Digital Artist</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Trust Indicators */}
          <div className="mt-8">
            <p className="text-sm text-blue-200 mb-4">Trusted by leading brands and creators</p>
            <div className="flex space-x-6 opacity-70">
              <div className="h-8 w-16 bg-white/20 rounded"></div>
              <div className="h-8 w-16 bg-white/20 rounded"></div>
              <div className="h-8 w-16 bg-white/20 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
