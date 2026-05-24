import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import ProductCard from '../ui/ProductCard';
import api from '../../lib/api';

const categories = [
  { key: 'all', label: '✨ All', emoji: '🎉' },
  { key: 'cake', label: '🎂 Cakes', emoji: '🎂' },
  { key: 'chocolate', label: '🍫 Chocolates', emoji: '🍫' },
  { key: 'custom', label: '🎨 Custom', emoji: '🎨' },
  { key: 'celebration', label: '🎊 Celebration', emoji: '🎊' },
];

export default function ProductsSection() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const { ref, inView } = useInView({ triggerOnce: true });

  useEffect(() => {
    api.get('/products').then(r => {
      setProducts(r.data.data || []);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const filtered = activeTab === 'all' ? products : products.filter(p => p.category === activeTab);

  return (
    <section id="products" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h2 className="section-heading">Our Sweet Menu</h2>
          <p className="section-subheading">Every item made fresh, every order made with love</p>
        </motion.div>

        {/* Special Offer Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="card mb-10 p-6 text-center overflow-hidden relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50 dark:from-choco-800 dark:via-cocoa-700 dark:to-choco-800 opacity-80" />
          <div className="relative z-10">
            <p className="font-accent text-2xl text-amber-600 dark:text-choco-400 mb-1">🎉 Special Offer</p>
            <h3 className="font-display text-xl md:text-2xl font-bold text-sage-800 dark:text-choco-200">
              Orders above ₹5000 get exclusive bulk discounts!
            </h3>
            <p className="text-sm text-sage-600 dark:text-choco-400 mt-2">
              Festival offers • Combo deals • Corporate gifting • Bulk chocolates
            </p>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary mt-4 inline-block"
            >
              Enquire Now
            </button>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map(cat => (
            <button
              key={cat.key}
              onClick={() => setActiveTab(cat.key)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeTab === cat.key
                  ? 'bg-gradient-to-r from-sage-500 to-sage-600 dark:from-choco-500 dark:to-choco-600 text-white shadow-lg scale-105'
                  : 'bg-sage-50 dark:bg-cocoa-800 text-sage-600 dark:text-choco-400 hover:bg-sage-100 dark:hover:bg-cocoa-700 border border-sage-200 dark:border-cocoa-600'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="card h-72 animate-pulse bg-sage-100 dark:bg-cocoa-800" />
            ))}
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filtered.map((product, i) => (
                <motion.div
                  key={product._id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
              {filtered.length === 0 && (
                <div className="col-span-full text-center py-16 text-sage-400 dark:text-choco-500">
                  <span className="text-5xl">🛒</span>
                  <p className="mt-4 text-lg">No products in this category yet.</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
