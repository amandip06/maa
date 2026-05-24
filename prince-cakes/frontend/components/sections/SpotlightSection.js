import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from '../ui/ProductCard';
import api from '../../lib/api';

export default function SpotlightSection() {
  const [items, setItems] = useState([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const { ref, inView } = useInView({ triggerOnce: true });
  const intervalRef = useRef(null);

  useEffect(() => {
    api.get('/products', { params: { spotlight: true } })
      .then(r => { setItems(r.data.data || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  // Auto-advance
  useEffect(() => {
    if (!items.length) return;
    intervalRef.current = setInterval(() => {
      setIndex(i => (i + 1) % Math.max(1, items.length - 2));
    }, 3500);
    return () => clearInterval(intervalRef.current);
  }, [items]);

  const prev = () => {
    clearInterval(intervalRef.current);
    setIndex(i => Math.max(0, i - 1));
  };
  const next = () => {
    clearInterval(intervalRef.current);
    setIndex(i => Math.min(items.length - 3, i + 1));
  };

  const visible = items.slice(index, index + 3);

  if (!loading && !items.length) return null;

  return (
    <section className="section-padding overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          {/* Animated spotlight heading */}
          <div className="inline-block mb-4">
            <span
              className="font-accent text-lg text-sage-500 dark:text-choco-400 tracking-widest uppercase"
              style={{ letterSpacing: '0.25em' }}
            >
              ✨ Spotlight
            </span>
          </div>
          <h2 className="section-heading">Spotlight Favourites</h2>
          <p className="section-subheading">Our most-loved, most-ordered, most-praised creations</p>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="card h-80 animate-pulse bg-sage-100 dark:bg-cocoa-800" />
            ))}
          </div>
        ) : (
          <div className="relative">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {visible.map(product => (
                <div key={product._id} className="relative">
                  {/* Spotlight glow */}
                  <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-amber-300/30 to-orange-300/20 dark:from-choco-500/20 dark:to-amber-700/20 blur-lg" />
                  <div className="relative">
                    <ProductCard product={product} />
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Nav buttons */}
            {items.length > 3 && (
              <div className="flex justify-center gap-4 mt-8">
                <button
                  onClick={prev}
                  disabled={index === 0}
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-sage-600 dark:text-choco-400 hover:bg-sage-100 dark:hover:bg-cocoa-700 disabled:opacity-30 transition-all"
                >
                  <ChevronLeft size={20} />
                </button>
                {/* Dots */}
                <div className="flex items-center gap-2">
                  {Array.from({ length: Math.max(1, items.length - 2) }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setIndex(i)}
                      className={`rounded-full transition-all ${
                        i === index
                          ? 'w-6 h-2.5 bg-sage-500 dark:bg-choco-500'
                          : 'w-2.5 h-2.5 bg-sage-200 dark:bg-cocoa-600'
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={next}
                  disabled={index >= items.length - 3}
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-sage-600 dark:text-choco-400 hover:bg-sage-100 dark:hover:bg-cocoa-700 disabled:opacity-30 transition-all"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
