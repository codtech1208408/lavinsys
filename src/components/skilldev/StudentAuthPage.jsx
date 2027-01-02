import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, User, Phone, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { LavinsysLogo } from '../LavinsysLogo';

export function StudentAuthPage({ onAuthSuccess, onBack }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register' | 'forgot'
  const [showPass, setShowPass] = useState(false);
  const [identifier, setIdentifier] = useState('rohit.kumar@email.com');
  const [password, setPassword] = useState('••••••••');
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'forgot') {
      setForgotSent(true);
      return;
    }
    const name =
      mode === 'register' && fullName.trim()
        ? fullName.trim()
        : 'Rohit Kumar';
    onAuthSuccess({
      name,
      email: identifier.includes('@') ? identifier : 'rohit.kumar@email.com',
      mobile: mobile || '+91 98765 43210',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#031836] via-[#063A7A] to-[#0099E6] px-4 py-6 sm:py-10 flex flex-col items-center justify-center animate-fade-up">
      {/* Top Back Link */}
      <div className="w-full max-w-md mb-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-100 hover:text-[#00D2FF] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Training Programs
        </button>
      </div>

      {/* Brand Logo + Tagline */}
      <div className="text-center mb-5">
        <div className="flex justify-center">
          <LavinsysLogo variant="header" showTagline={false} />
        </div>
        <p className="mt-2 text-xs sm:text-sm font-bold text-white">
          Where Talent <span className="block text-[#00D2FF]">Meets Opportunity.</span>
        </p>
      </div>

      {/* White Auth Card matching image copy 32.png */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-5 sm:p-7 text-[#062246] relative overflow-hidden animate-scale-pop">
        {/* Top Row: Heading + Graduation Cap & Books SVG */}
        <div className="flex items-start justify-between gap-3 mb-5">
          <div>
            <h1 className="text-2xl sm:text-[26px] font-extrabold text-[#062246] leading-tight">
              {mode === 'login' && 'Welcome Back!'}
              {mode === 'register' && 'Create Account'}
              {mode === 'forgot' && 'Reset Password'}
            </h1>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed max-w-[230px]">
              {mode === 'login' &&
                'Login to your Lavinsys account and continue your learning journey.'}
              {mode === 'register' &&
                'Register for your Lavinsys student account to access courses & mentors.'}
              {mode === 'forgot' &&
                'Enter your registered email or mobile to receive a password reset link.'}
            </p>
          </div>

          {/* Graduation Cap on Books Illustration */}
          <svg viewBox="0 0 110 90" className="w-24 h-20 shrink-0 animate-float-slow">
            <circle cx="58" cy="46" r="38" fill="#EAF4FF" />
            <rect x="24" y="54" width="64" height="12" rx="4" fill="#0B6CD9" />
            <rect x="28" y="57" width="56" height="6" rx="2" fill="#E0F2FE" />
            <rect x="20" y="42" width="68" height="12" rx="4" fill="#0284C7" />
            <rect x="24" y="45" width="60" height="6" rx="2" fill="#BAE6FD" />
            <polygon points="56,14 90,28 56,42 22,28" fill="#0F294A" />
            <path d="M36 33 V43 C36 47 76 47 76 43 V33" fill="#1E3A5F" />
            <line x1="78" y1="30" x2="78" y2="52" stroke="#FBBF24" strokeWidth="2.5" />
            <circle cx="78" cy="53" r="3" fill="#FBBF24" />
          </svg>
        </div>

        {forgotSent ? (
          <div className="py-6 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-[#10B981] mx-auto" />
            <h2 className="text-base font-extrabold text-[#062246]">Reset Link Sent!</h2>
            <p className="text-xs text-slate-600">
              We sent password reset instructions to <span className="font-bold">{identifier}</span>.
            </p>
            <button
              type="button"
              onClick={() => {
                setForgotSent(false);
                setMode('login');
              }}
              className="w-full py-2.5 rounded-full bg-gradient-to-r from-[#00C6FF] to-[#0099E6] text-white font-bold text-sm cursor-pointer"
            >
              Back to Login
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {mode === 'register' && (
              <>
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-[#062246] mb-1">
                    <User className="w-3.5 h-3.5 text-[#062246]" /> Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0099E6]"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-[#062246] mb-1">
                    <Phone className="w-3.5 h-3.5 text-[#062246]" /> Mobile Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="Enter 10-digit mobile number"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0099E6]"
                  />
                </div>
              </>
            )}

            <div>
              <label className="flex items-center gap-1.5 text-xs font-bold text-[#062246] mb-1">
                <Mail className="w-3.5 h-3.5 text-[#062246]" /> Email or Mobile Number
              </label>
              <input
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Enter your email or mobile number"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0099E6]"
              />
            </div>

            {mode !== 'forgot' && (
              <div>
                <label className="flex items-center gap-1.5 text-xs font-bold text-[#062246] mb-1">
                  <Lock className="w-3.5 h-3.5 text-[#062246]" /> Password
                </label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-3.5 pr-10 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0099E6]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPass ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>
                </div>
                {mode === 'login' && (
                  <div className="text-right mt-1">
                    <button
                      type="button"
                      onClick={() => setMode('forgot')}
                      className="text-[11px] font-bold text-[#0B6CD9] hover:underline cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  </div>
                )}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-gradient-to-r from-[#00C6FF] to-[#0099E6] text-white font-extrabold text-sm shadow-lg hover:brightness-110 transition-all cursor-pointer"
            >
              {mode === 'login' && 'Login'}
              {mode === 'register' && 'Register Now'}
              {mode === 'forgot' && 'Send Reset Link'}
            </button>

            {mode !== 'forgot' && (
              <>
                <div className="flex items-center gap-3 my-2">
                  <div className="flex-1 h-px bg-slate-200" />
                  <span className="text-xs text-slate-400 font-medium">or</span>
                  <div className="flex-1 h-px bg-slate-200" />
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onAuthSuccess({
                      name: 'Rohit Kumar',
                      email: 'rohit.kumar@email.com',
                      mobile: '+91 98765 43210',
                    })
                  }
                  className="w-full py-2.5 rounded-full border border-slate-200 bg-white text-xs sm:text-sm font-bold text-[#062246] flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <span className="font-extrabold text-[#EA4335]">G</span> Continue with Google
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onAuthSuccess({
                      name: 'Rohit Kumar',
                      email: 'rohit.kumar@email.com',
                      mobile: '+91 98765 43210',
                    })
                  }
                  className="w-full py-2.5 rounded-full border border-slate-200 bg-white text-xs sm:text-sm font-bold text-[#062246] flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <span className="text-base leading-none"></span> Continue with Apple
                </button>
              </>
            )}

            <div className="pt-2 text-center text-xs text-slate-600">
              {mode === 'login' ? (
                <>
                  Don&apos;t have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setMode('register')}
                    className="font-bold text-[#0B6CD9] hover:underline cursor-pointer"
                  >
                    Register Now
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setMode('login')}
                    className="font-bold text-[#0B6CD9] hover:underline cursor-pointer"
                  >
                    Login
                  </button>
                </>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
