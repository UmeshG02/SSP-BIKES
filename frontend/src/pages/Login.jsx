import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Eye, EyeOff, AlertTriangle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login, admin, error, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect if already logged in
    if (admin) {
      navigate('/admin');
    }
  }, [admin, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return;
    const success = await login(email, password);
    if (success) {
      navigate('/admin');
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 relative">
      
      {/* Background grids */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>

      <div className="w-full max-w-md glass-panel border-velocity-red/20 shadow-[0_0_40px_rgba(255,0,60,0.1)] p-8 relative">
        {/* Glow indicator top border */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-velocity-red to-transparent"></div>

        {/* Portal Header */}
        <div className="flex flex-col items-center mb-8 text-center select-none">
          <div className="p-3.5 bg-velocity-red/10 border border-velocity-red/30 rounded-sm text-velocity-red mb-3 shadow-neon">
            <Shield className="w-6 h-6" />
          </div>
          <h2 className="font-heading text-xl font-black uppercase text-white tracking-widest">
            Control Center
          </h2>
          <p className="text-xs text-gray-500 font-semibold tracking-wider mt-1 uppercase">
            Admin Authentication Required
          </p>
        </div>

        {/* Error message block */}
        {error && (
          <div className="mb-6 flex gap-2.5 items-center bg-red-950/20 border border-red-500/30 text-red-400 p-3.5 text-xs rounded-sm font-semibold leading-relaxed">
            <AlertTriangle className="w-4 h-4 shrink-0 text-red-500" />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-[10px] text-gray-400 uppercase tracking-widest font-heading font-bold mb-2">
              ADMIN EMAIL
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="e.g. admin@sspbikes.com"
              className="w-full bg-white/5 border border-velocity-border focus:border-velocity-red focus:outline-none px-4 py-3 text-sm tracking-wider font-semibold rounded-sm text-white placeholder-gray-600 transition-colors"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-[10px] text-gray-400 uppercase tracking-widest font-heading font-bold mb-2">
              SECURITY KEY
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••••••"
                className="w-full bg-white/5 border border-velocity-border focus:border-velocity-red focus:outline-none pl-4 pr-11 py-3 text-sm tracking-wider font-semibold rounded-sm text-white placeholder-gray-600 transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-3 flex items-center justify-center font-heading font-bold tracking-widest mt-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
            ) : (
              'AUTHORIZE'
            )}
          </button>
        </form>

        {/* Seeding credentials tip */}
        <div className="mt-8 text-center text-[10px] text-gray-600 leading-relaxed font-semibold">
          <p className="uppercase tracking-wider text-velocity-red mb-1">Developer Sandbox Info</p>
          <p>Login with default seeded credentials:</p>
          <p className="text-gray-400 font-mono select-all mt-0.5">admin@sspbikes.com / adminpassword123</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
