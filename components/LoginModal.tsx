import React, { useState, useEffect } from 'react';
import { X, Loader2, ArrowRight, AlertCircle, UserCheck, Copy, Check } from 'lucide-react';
import { signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth, googleProvider } from '../services/firebase';
import { User } from '../types';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDemoLogin?: (user: User) => void;
}

const GoogleIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onDemoLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [error, setError] = useState<string | null>(null);
  const [showDemoFallback, setShowDemoFallback] = useState(false);
  const [currentDomain, setCurrentDomain] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCurrentDomain(window.location.hostname);
  }, []);

  if (!isOpen) return null;

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setIsLoading(true);
    setError(null);

    try {
      if (authMode === 'signup') {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, {
            displayName: email.split('@')[0]
        });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      onClose();
      resetForm();
    } catch (err: any) {
      console.error(err);
      handleAuthError(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await signInWithPopup(auth, googleProvider);
      onClose();
      resetForm();
    } catch (err: any) {
      console.error(err);
      handleAuthError(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAuthError = (err: any) => {
    let errorMessage = "An error occurred. Please try again.";
    
    // Handle configuration errors specifically
    if (err.code === 'auth/unauthorized-domain') {
        errorMessage = "This domain is not authorized in Firebase settings.";
        setShowDemoFallback(true);
    } else if (err.code === 'auth/configuration-not-found' || 
        err.code === 'auth/operation-not-allowed' || 
        err.message?.includes('configuration')) {
      errorMessage = "Firebase Authentication is not configured correctly.";
      setShowDemoFallback(true);
    } else if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
      errorMessage = "Invalid email or password.";
    } else if (err.code === 'auth/email-already-in-use') {
      errorMessage = "This email is already in use.";
    } else if (err.code === 'auth/weak-password') {
      errorMessage = "Password should be at least 6 characters.";
    } else if (err.code === 'auth/popup-closed-by-user') {
        errorMessage = "Sign in cancelled.";
    }
    
    setError(errorMessage);
  };

  const handleDemoLogin = () => {
    if (onDemoLogin) {
      onDemoLogin({
        name: 'Demo User',
        email: 'demo@lumina.com',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80'
      });
      onClose();
      resetForm();
    }
  };

  const copyDomain = () => {
    navigator.clipboard.writeText(currentDomain);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setError(null);
    setShowDemoFallback(false);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-md transition-opacity" 
        onClick={onClose}
      />

      <div className="relative w-full max-w-[440px] bg-white rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-300">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-900 transition-colors rounded-full hover:bg-gray-100 z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8 md:p-10">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              {authMode === 'signin' ? 'Welcome back' : 'Create account'}
            </h2>
            <p className="text-gray-500">Enter your details to access your account.</p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 flex flex-col items-start gap-2">
                <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-red-600 font-medium">{error}</p>
                </div>
                {showDemoFallback && (
                    <div className="ml-8 mt-1 w-full pr-4">
                      <p className="text-xs text-gray-500 mb-2">
                        To fix this, add the following domain to "Authorized domains" in Firebase Console &gt; Auth &gt; Settings:
                      </p>
                      <div 
                        onClick={copyDomain}
                        className="mb-3 p-2 bg-white border border-red-200 rounded-lg text-xs font-mono text-gray-700 break-all flex justify-between items-center cursor-pointer hover:bg-red-50 transition-colors group"
                      >
                        <span className="truncate mr-2">{currentDomain}</span>
                        {copied ? <Check className="w-3 h-3 text-green-600" /> : <Copy className="w-3 h-3 text-gray-400 group-hover:text-gray-600" />}
                      </div>
                      <div className="h-px w-full bg-red-100 my-3"></div>
                      <button 
                          onClick={handleDemoLogin}
                          className="text-sm font-semibold text-red-700 hover:underline flex items-center"
                      >
                          Skip & use Demo Account <ArrowRight className="w-3 h-3 ml-1" />
                      </button>
                    </div>
                )}
            </div>
          )}

          <form onSubmit={handleEmailAuth} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-700 uppercase tracking-wide ml-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border-transparent focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all outline-none"
                placeholder="name@example.com"
                required
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-700 uppercase tracking-wide ml-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border-transparent focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all outline-none"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all transform active:scale-[0.98] flex items-center justify-center space-x-2 shadow-lg shadow-blue-500/30"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <span>{authMode === 'signin' ? 'Sign In' : 'Sign Up'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-100"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500 font-medium">Or continue with</span>
            </div>
          </div>

          <button
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className="w-full py-3 bg-white border border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all flex items-center justify-center space-x-3 group"
          >
            <div className="p-1 bg-white rounded-full group-hover:scale-110 transition-transform">
              <GoogleIcon />
            </div>
            <span>Google</span>
          </button>

          <div className="mt-8 text-center text-sm text-gray-500">
            {authMode === 'signin' ? "Don't have an account? " : "Already have an account? "}
            <button 
              onClick={() => {
                  setAuthMode(authMode === 'signin' ? 'signup' : 'signin');
                  setError(null);
                  setShowDemoFallback(false);
              }}
              className="text-blue-600 font-semibold hover:underline"
            >
              {authMode === 'signin' ? 'Sign up' : 'Log in'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;