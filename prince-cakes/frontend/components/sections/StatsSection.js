import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import api from '../../lib/api';

const defaultStats = [
  { key: 'chocolatesMade', label: 'Chocolates Made', emoji: '🍫', suffix: '+' },
  { key: 'cakesDelivered', label: 'Cakes Delivered', emoji: '🎂', suffix: '+' },
  { key: 'avgRating', label: 'Avg. Customer Rating', emoji: '⭐', suffix: '/5', decimals: 1 },
  { key: 'happyCustomers', label: 'Happy Customers', emoji: '😊', suffix: '+' },
];

export default function StatsSection() {
  const [stats, setStats] = useState({ chocolatesMade: 8500, cakesDelivered: 1500, avgRating: 4.9, happyCustomers: 1200 });
  const { ref, inView } = useInView({ triggerOnce: true });

  useEffect(() => {
    api.get('/stats').then(r => setStats(r.data.data || {})).catch(() => {});
  }, []);

  return (
    <section className="section-padding bg-gradient-to-br from-sage-600 to-sage-800 dark:from-choco-700 dark:to-cocoa-900">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-2">By the Numbers</h2>
          <p className="font-accent text-xl text-sage-200 dark:text-choco-300">Our sweet journey in stats</p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {defaultStats.map((stat, i) => (
            <motion.div
              key={stat.key}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.15, type: 'spring', stiffness: 200 }}
              className="text-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20"
            >
              <div className="text-4xl mb-3 animate-bounce-gentle" style={{ animationDelay: `${i * 0.3}s` }}>
                {stat.emoji}
              </div>
              <div className="font-display text-3xl md:text-4xl font-black text-white">
                {inView ? (
                  <CountUp
                    end={parseFloat(stats[stat.key]) || 0}
                    duration={2.5}
                    decimals={stat.decimals || 0}
                    separator=","
                  />
                ) : '0'}
                {stat.suffix}
              </div>
              <p className="text-sage-200 dark:text-choco-300 text-sm font-semibold mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
