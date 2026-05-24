import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Custom404() {
  return (
    <>
      <Head><title>404 — Page Not Found | Prince Home Made Cakes</title></Head>
      <div className="min-h-screen flex flex-col items-center justify-center gradient-bg text-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-8xl mb-4 animate-bounce">🎂</div>
          <h1 className="font-display text-6xl font-black text-sage-800 dark:text-choco-200 mb-3">404</h1>
          <p className="font-accent text-2xl text-sage-500 dark:text-choco-400 mb-2">Oops! Page Not Found</p>
          <p className="text-sage-600 dark:text-choco-400 mb-8 max-w-sm">
            Looks like this page crumbled! Don't worry, there are plenty of sweet things back home.
          </p>
          <Link href="/" className="btn-primary inline-block">
            🏠 Back to Home
          </Link>
        </motion.div>
      </div>
    </>
  );
}
