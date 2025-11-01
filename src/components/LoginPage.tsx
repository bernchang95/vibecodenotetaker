import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Lock, Mail, Sparkles } from 'lucide-react';

interface LoginPageProps {
  onLogin: () => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        });
        if (error) throw error;
        alert('Sign up successful! Please log in.');
        setIsSignUp(false);
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        onLogin();
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FF6F61] via-[#6B5B95] to-[#88B04B] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Memphis Design Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-[#F7CAC9] rounded-full opacity-60"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-[#88B04B] transform rotate-45 opacity-50"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 border-8 border-[#FF6F61] rounded-full opacity-40"></div>
        <div className="absolute top-1/3 right-1/3 w-16 h-16 bg-[#6B5B95] transform rotate-12 opacity-60"></div>
        <div className="absolute bottom-40 right-10 w-28 h-28 bg-[#F7CAC9] transform -rotate-45 opacity-50"></div>
        
        {/* Zigzag patterns */}
        <svg className="absolute top-0 left-1/2 w-64 h-32 opacity-30" viewBox="0 0 100 50">
          <polyline points="0,25 10,10 20,25 30,10 40,25 50,10 60,25 70,10 80,25 90,10 100,25" 
                    fill="none" stroke="#F7CAC9" strokeWidth="4"/>
        </svg>
        <svg className="absolute bottom-0 right-1/4 w-48 h-24 opacity-30" viewBox="0 0 100 50">
          <polyline points="0,25 10,40 20,25 30,40 40,25 50,40 60,25 70,40 80,25 90,40 100,25" 
                    fill="none" stroke="#88B04B" strokeWidth="4"/>
        </svg>
      </div>

      <div className="relative bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md border-8 border-[#FF6F61] transform hover:rotate-1 transition-transform">
        {/* Decorative corner elements */}
        <div className="absolute -top-4 -left-4 w-12 h-12 bg-[#88B04B] rounded-full"></div>
        <div className="absolute -top-4 -right-4 w-12 h-12 bg-[#F7CAC9] transform rotate-45"></div>
        <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-[#6B5B95] transform rotate-45"></div>
        <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-[#FF6F61] rounded-full"></div>

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#FF6F61] to-[#6B5B95] rounded-2xl mb-4 transform rotate-6 shadow-lg">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-[#6B5B95] mb-2">Notes Vault</h1>
          <p className="text-[#FF6F61] font-medium text-lg">Your Personal Memory Palace</p>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-[#FF6F61] bg-opacity-20 border-4 border-[#FF6F61] rounded-2xl">
            <p className="text-[#FF6F61] font-semibold text-center">{error}</p>
          </div>
        )}

        <form onSubmit={handleAuth} className="space-y-6">
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#6B5B95] w-5 h-5" />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-12 pr-4 py-4 border-4 border-[#88B04B] rounded-2xl focus:outline-none focus:border-[#FF6F61] transition-colors text-lg font-medium"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#6B5B95] w-5 h-5" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full pl-12 pr-4 py-4 border-4 border-[#88B04B] rounded-2xl focus:outline-none focus:border-[#FF6F61] transition-colors text-lg font-medium"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-[#FF6F61] to-[#6B5B95] text-white font-bold text-xl rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed border-4 border-[#6B5B95]"
          >
            {loading ? 'Loading...' : isSignUp ? 'Sign Up' : 'Log In'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-[#6B5B95] font-semibold hover:text-[#FF6F61] transition-colors text-lg underline decoration-4 decoration-[#88B04B]"
          >
            {isSignUp ? 'Already have an account? Log In' : "Don't have an account? Sign Up"}
          </button>
        </div>
      </div>
    </div>
  );
}
