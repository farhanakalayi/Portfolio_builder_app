import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Loader2, Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import { authService } from '../services/auth';

const ResetPassword: React.FC = () => {
  const { token } = useParams<{ token: string }>();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!token) return toast.error('Reset link is invalid');
    if (password.length < 6) return toast.error('Password must be at least 6 characters');
    if (password !== confirmPassword) return toast.error('Passwords do not match');

    setIsLoading(true);
    try {
      await authService.resetPassword(token, password);
      toast.success('Password reset successful');
      navigate('/login');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Unable to reset password');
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
        <h1 className="text-3xl font-bold text-white">Create a new password</h1>
        <p className="mt-2 text-white/80">Choose a password with at least 6 characters.</p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label htmlFor="new-password" className="mb-2 block text-sm font-medium text-white">New Password</label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-white/60" />
              <input id="new-password" type="password" required minLength={6} value={password} onChange={(event) => setPassword(event.target.value)} className="form-input w-full rounded-lg border border-white/20 py-3 pl-10 pr-4 text-white" placeholder="Enter new password" />
            </div>
          </div>
          <div>
            <label htmlFor="confirm-password" className="mb-2 block text-sm font-medium text-white">Confirm Password</label>
            <input id="confirm-password" type="password" required minLength={6} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} className="form-input w-full rounded-lg border border-white/20 px-4 py-3 text-white" placeholder="Confirm new password" />
          </div>
          <button type="submit" disabled={isLoading} className="btn-gradient flex w-full items-center justify-center rounded-lg px-4 py-3 font-semibold text-white disabled:opacity-50">
            {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Reset password'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
