import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import ProductCard from '../ui/ProductCard';
import api from '../../lib/api';

export default function BestSellersSection() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { ref, inView } = useInView({ triggerOnce: true });

  useEffect(() => {
    api.get('/products', { params: { bestSeller: true } })
      .then(r => { setItems(r.data.data || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (!loading && !items.length) return null;

  return (
    <section className="section-padding bg-gradient-to-br from-amber-50 via-cream-50 to-orange-50 dark:from-cocoa-800 dark:via-choco-950 dark:to-cocoa-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 mb-4 px-5 py-2 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-sm font-bold tracking-wide">
            🏆 Most Loved
          </span>
          <h2 className="section-heading">Our Best Sellers</h2>
          <p className="section-subheading">Customer favourites, ordered again and again</p>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="card h-72 animate-pulse bg-amber-100 dark:bg-cocoa-800" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((product, i) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                {/* Best seller crown badge */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
                  <span className="text-2xl">👑</span>
                </div>
                <div className="mt-4">
                  <ProductCard product={product} />
                </div>
                {/* Customer favourite tag */}
                <div className="absolute bottom-4 left-4 right-4 flex justify-center pointer-events-none">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-400/90 text-amber-900 shadow">
                    ❤️ Customer Favourite
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
