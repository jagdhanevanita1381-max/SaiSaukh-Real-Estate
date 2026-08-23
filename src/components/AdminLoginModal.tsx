import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { BrandLogo } from './BrandLogo';
import { Lock, Mail, Eye, EyeOff, X, ShieldCheck } from 'lucide-react';

export const AdminLoginModal: React.FC = () => {
  const { isLoginModalOpen, closeLoginModal, loginAdmin, language } = useData();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isLoginModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);

    setTimeout(() => {
      const res = loginAdmin(email, password);
      setIsSubmitting(false);
      if (!res.success) {
        setErrorMsg(res.message || 'Invalid Login ID or Password');
      }
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-md bg-[#06152E] rounded-2xl shadow-2xl border border-[#F59E0B]/40 overflow-hidden text-white animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-[#03101F] px-6 py-5 flex items-center justify-between border-b border-[#F59E0B]/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#10243E] to-[#03101F] border border-[#F59E0B]/60 flex items-center justify-center shadow">
              <BrandLogo size="sm" showText={false} />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-serif-luxury flex items-center gap-2">
                <span>Owner Portal</span>
                <span className="text-[10px] bg-[#F59E0B] text-black px-2 py-0.5 rounded font-bold uppercase">
                  Secure
                </span>
              </h3>
              <p className="text-xs text-slate-400">Sai Sukh Land Developers</p>
            </div>
          </div>

          <button
            onClick={closeLoginModal}
            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5">

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Login ID field */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>Owner Login ID / Email</span>
              </label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter owner email or ID"
                autoComplete="username"
                required
                className="w-full bg-[#03101F] border border-white/20 focus:border-[#F59E0B] rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors"
              />
            </div>

            {/* Password field */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>Owner Password</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter owner password"
                  autoComplete="current-password"
                  required
                  className="w-full bg-[#03101F] border border-white/20 focus:border-[#F59E0B] rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {errorMsg && (
              <div className="text-xs text-red-400 bg-red-950/40 border border-red-800/60 p-2.5 rounded-lg">
                {errorMsg}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-black font-bold text-xs sm:text-sm shadow-lg active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <span>Logging In...</span>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4 text-black" />
                  <span>Access Owner Dashboard</span>
                </>
              )}
            </button>
          </form>

        </div>

      </div>
    </div>
  );
};
