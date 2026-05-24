import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { useAdmin } from '../../context/AdminContext';
import { Menu, X, ShieldCheck, LogOut } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const { dark, toggle } = useTheme();
  const { isAdmin, logout } = useAdmin();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`navbar-sticky ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="#home" className="flex flex-col leading-tight">
          <span className="font-display text-xl font-bold text-sage-700 dark:text-choco-300">
            🎂 Prince
          </span>
          <span className="font-accent text-xs text-sage-500 dark:text-choco-400">
            Home Made Cakes & Chocolates
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-sm font-semibold text-sage-700 dark:text-choco-300 hover:text-sage-500 dark:hover:text-choco-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-3">
          {/* Dark mode toggle */}
          <button
            onClick={toggle}
            className="relative w-14 h-7 rounded-full transition-all duration-500 focus:outline-none"
            style={{
              background: dark
                ? 'linear-gradient(135deg, #6b3520, #e07d3c)'
                : 'linear-gradient(135deg, #94c293, #3d8a3c)',
            }}
            aria-label="Toggle dark mode"
          >
            <motion.span
              className="absolute top-0.5 w-6 h-6 rounded-full bg-white shadow-md flex items-center justify-center text-xs"
              animate={{ x: dark ? 28 : 2 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            >
              {dark ? '🌙' : '☀️'}
            </motion.span>
          </button>

          {/* Admin indicator */}
          {isAdmin && (
            <div className="hidden md:flex items-center gap-2">
              <span className="text-xs font-semibold px-2 py-1 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 flex items-center gap-1">
                <ShieldCheck size={12} /> Admin
              </span>
              <button
                onClick={logout}
                className="text-xs text-sage-600 dark:text-choco-400 hover:text-red-500 transition-colors flex items-center gap-1"
              >
                <LogOut size={14} /> Logout
              </button>
            </div>
          )}

          {!isAdmin && (
            <Link
              href="/admin/login"
              className="hidden md:flex items-center gap-1 text-xs text-sage-500 dark:text-choco-500 hover:text-sage-700 dark:hover:text-choco-300 transition-colors"
            >
              <ShieldCheck size={14} /> Admin
            </Link>
          )}

          {/* Mobile menu toggle */}
          <button
            className="md:hidden text-sage-700 dark:text-choco-300"
            onClick={() => setMobileOpen(o => !o)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden glass border-t border-sage-200 dark:border-cocoa-700"
          >
            <div className="flex flex-col gap-1 p-4">
              {navLinks.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 px-4 rounded-lg font-body text-sm font-semibold text-sage-700 dark:text-choco-300 hover:bg-sage-100 dark:hover:bg-cocoa-700 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              {isAdmin ? (
                <button
                  onClick={() => { logout(); setMobileOpen(false); }}
                  className="py-2 px-4 rounded-lg text-left text-sm text-red-500 font-semibold"
                >
                  Logout (Admin)
                </button>
              ) : (
                <Link
                  href="/admin/login"
                  onClick={() => setMobileOpen(false)}
                  className="py-2 px-4 rounded-lg text-sm text-sage-500 dark:text-choco-400"
                >
                  Admin Login
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
