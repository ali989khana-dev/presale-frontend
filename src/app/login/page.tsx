'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const { login, isAuthenticated } = useAuth();
  const router = useRouter();

  // Handle redirection in useEffect to avoid rendering issues
  useEffect(() => {
    // Wait for auth state to resolve, then redirect or drop loading
    if (isAuthenticated === undefined) {
      return;
    }

    if (isAuthenticated) {
      router.replace('/dashboard');
      return;
    }

    setIsLoading(false);
  }, [isAuthenticated, router]);

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevent form from submitting normally

    if (!username || !password) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await login({ username, password });

      if (result.success) {
        toast.success('Login successful!');
        router.push('/dashboard');
      } else {
        toast.error(result.message || 'Login failed');
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error(error);
      toast.error('An unexpected error occurred');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="border-0 shadow-2xl bg-white/10 backdrop-blur-lg p-6 rounded-lg">
          <h1 className="text-2xl font-bold text-white text-center mb-4">
            Dashboard Login
          </h1>
          <p className="text-gray-300 text-center mb-6">
            Enter your credentials to access the dashboard
          </p>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-white block mb-2">Username</label>
              <input
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Enter your username"
                className="w-full p-3 bg-white/10 border border-white/20 text-white placeholder:text-gray-400 rounded"
                disabled={isSubmitting}
              />
            </div>
            <div>
              <label className="text-white block mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full p-3 bg-white/10 border border-white/20 text-white placeholder:text-gray-400 rounded"
                disabled={isSubmitting}
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="inline mr-2 h-4 w-4 animate-spin" />
                  Logging in...
                </>
              ) : (
                'Login'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
