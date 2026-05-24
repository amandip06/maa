import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { useAdmin } from '../../context/AdminContext';
import { useTheme } from '../../context/ThemeContext';
import toast from 'react-hot-toast';
import { ShieldCheck, Eye, EyeOff, Lock, User } from 'lucide-react';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAdmin();
  const { dark, toggle } = useTheme();
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(username, password);
      toast.success('Welcome back, Admin! 🎂');
      router.push('/admin/dashboard');
    } catch (err) {
      toast.error('Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Admin Login — Prince Home Made Cakes</title>
      </Head>

      <div className="min-h-screen flex items-center justify-center gradient-bg px-4 relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-10 left-10 w-64 h-64 rounded-full blur-3xl opacity-20 bg-sage-300 dark:bg-choco-700 animate-float pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full blur-3xl opacity-20 bg-cream-300 dark:bg-choco-800 animate-float-delayed pointer-events-none" />

        {/* Theme toggle */}
        <button
          onClick={toggle}
          className="absolute top-6 right-6 w-12 h-6 rounded-full transition-all duration-500"
          style={{
            background: dark
              ? 'linear-gradient(135deg, #6b3520, #e07d3c)'
              : 'linear-gradient(135deg, #94c293, #3d8a3c)',
          }}
        >
          <motion.span
            className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow flex items-center justify-center text-[10px]"
            animate={{ x: dark ? 22 : 2 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          >
            {dark ? '🌙' : '☀️'}
          </motion.span>
        </button>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <div className="card p-10">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sage-400 to-sage-600 dark:from-choco-500 dark:to-choco-700 flex items-center justify-center mx-auto mb-4 shadow-lg">
                <ShieldCheck className="text-white" size={32} />
              </div>
              <h1 className="font-display text-2xl font-bold text-sage-800 dark:text-choco-200">Admin Access</h1>
              <p className="text-sm text-sage-500 dark:text-choco-400 mt-1">
                Prince Home Made Cakes & Chocolates
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Username */}
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-sage-400 dark:text-choco-500" size={18} />
                <input
                  type="text"
                  placeholder="Username"
                  required
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-sage-200 dark:border-cocoa-600
                             bg-white dark:bg-cocoa-800 text-sage-800 dark:text-choco-200
                             focus:outline-none focus:ring-2 focus:ring-sage-400 dark:focus:ring-choco-500
                             placeholder-sage-300 dark:placeholder-choco-600 text-sm"
                />
              </div>

              {/* Password */}
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-sage-400 dark:text-choco-500" size={18} />
                <input
                  type={showPw ? 'text' : 'password'}
                  placeholder="Password"
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full pl-11 pr-11 py-3 rounded-xl border border-sage-200 dark:border-cocoa-600
                             bg-white dark:bg-cocoa-800 text-sage-800 dark:text-choco-200
                             focus:outline-none focus:ring-2 focus:ring-sage-400 dark:focus:ring-choco-500
                             placeholder-sage-300 dark:placeholder-choco-600 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(v => !v)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sage-400 dark:text-choco-500 hover:text-sage-600"
                >
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary w-full py-3 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Authenticating…
                  </>
                ) : (
                  <>
                    <ShieldCheck size={18} /> Login to Admin
                  </>
                )}
              </motion.button>
            </form>

            <p className="text-center text-xs text-sage-400 dark:text-choco-500 mt-6">
              Secure admin access only. Authorised personnel only.
            </p>

            <div className="text-center mt-4">
              <a href="/" className="text-sm text-sage-500 dark:text-choco-400 hover:underline">
                ← Back to Website
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
}
