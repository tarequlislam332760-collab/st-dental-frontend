import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import { Lock, Mail, User, AlertCircle, Loader2, Eye, EyeOff } from 'lucide-react';

const API_LOGIN = 'https://st-dental-backend.vercel.app/api/auth/login';

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (localStorage.getItem('adminToken')) navigate('/st-admin-secure', { replace: true });
  }, [navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await axios.post(API_LOGIN, { email: form.email, password: form.password });
      if (res.data?.success && res.data.token) {
        localStorage.setItem('adminToken', res.data.token);
        localStorage.setItem('adminName', form.name.trim() || 'Admin');
        navigate('/st-admin-secure', { replace: true });
      } else {
        setError('Login failed. Please try again.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Could not connect to server.');
    } finally {
      setLoading(false);
    }
  };

  const inputCls =
    'w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#0891B2] focus:shadow-[0_0_15px_rgba(8,145,178,0.25)] transition-all';

  return (
    <div className="min-h-screen bg-[#0B1220] flex items-center justify-center px-4 relative overflow-hidden">
      <motion.div
        className="absolute -top-20 -left-20 w-96 h-96 bg-[#0891B2] rounded-full blur-[140px] opacity-20"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#06B6D4] rounded-full blur-[120px] opacity-10" />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md bg-[#0F1E2E] border border-[#0891B2]/20 rounded-[40px] p-8 md:p-10 shadow-2xl"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-[#0891B2] to-[#06B6D4] rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-[0_10px_30px_rgba(8,145,178,0.4)]">
            <Lock className="text-white" size={28} />
          </div>
          <h1 className="text-2xl font-black text-white uppercase tracking-tighter">
            Admin <span className="text-[#22D3EE]">Login</span>
          </h1>
          <p className="text-[10px] text-gray-400 uppercase tracking-[3px] mt-2">S.T Laser Dental &amp; Skin Care</p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-2xl px-4 py-3 mb-5"
          >
            <AlertCircle size={16} className="shrink-0" /> {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your name (optional)" className={inputCls} autoComplete="name" />
          </div>

          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="Email" className={inputCls} autoComplete="username" />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input type={showPw ? 'text' : 'password'} name="password" required value={form.password} onChange={handleChange} placeholder="Password" className={inputCls + ' pr-12'} autoComplete="current-password" />
            <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#22D3EE] transition-colors" aria-label="Toggle password">
              {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-[#0891B2] to-[#06B6D4] text-white py-4 rounded-2xl font-black uppercase tracking-widest shadow-[0_10px_30px_rgba(8,145,178,0.3)] flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? <><Loader2 className="animate-spin" size={18} /> Signing in...</> : 'Sign In'}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};

export default Login;
