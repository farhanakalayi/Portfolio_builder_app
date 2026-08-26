import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Loader2, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { authService } from '../services/auth';

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [resetUrl, setResetUrl] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    setResetUrl(null);
    try {
      const response = await authService.forgotPassword(email);
      setResetUrl(response.resetUrl || null);
      toast.success('If the email exists, a reset link is ready.');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Unable to create reset link');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen animated-gradient flex items-center justify-center px-4 py-12">
      <div className="glass-heavy form-panel w-full max-w-md rounded-2xl p-8 shadow-2xl">
        <Link to="/login" className="mb-6 inline-flex items-center gap-2 text-sm text-white/80 hover:text-white">
          <ArrowLeft className="h-4 w-4" /> Back to sign in
        </Link>
        <h1 className="text-3xl font-bold text-white">Forgot password?</h1>
        <p className="mt-2 text-white/80">Enter your email and we will create a password reset link.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label htmlFor="forgot-email" className="mb-2 block text-sm font-medium text-white">Email Address</label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-white/60" />
              <input
                id="forgot-email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="form-input w-full rounded-lg border border-white/20 py-3 pl-10 pr-4 text-white"
                placeholder="Enter your email"
              />
            </div>
          </div>
          <button type="submit" disabled={isLoading} className="btn-gradient flex w-full items-center justify-center rounded-lg px-4 py-3 font-semibold text-white disabled:opacity-50">
            {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Send reset link'}
          </button>
        </form>

        {resetUrl && (
          <div className="mt-6 rounded-lg border border-sky-300/40 bg-sky-500/15 p-4 text-sm text-white">
            <p className="font-semibold">Development reset link</p>
            <a href={resetUrl} className="mt-2 block break-all text-sky-200 underline">Open password reset</a>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
