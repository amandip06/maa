import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const features = [
  { emoji: '🌿', title: 'Fresh Ingredients', desc: 'Only the finest locally-sourced, fresh ingredients — no preservatives, ever.' },
  { emoji: '🤲', title: 'Handmade Quality', desc: 'Every item is hand-crafted by Arpita with meticulous attention to taste and detail.' },
  { emoji: '🚀', title: 'Fast Delivery', desc: 'Same-day and next-day delivery available within Haldia and nearby areas.' },
  { emoji: '💰', title: 'Affordable Pricing', desc: 'Premium quality at pocket-friendly prices. Special discounts on bulk orders.' },
  { emoji: '👑', title: 'Premium Taste', desc: 'Award-worthy flavors from a recipe book perfected over years of passionate baking.' },
  { emoji: '🎨', title: 'Full Customization', desc: 'Any theme, flavor, size, or design — we bring your sweetest vision to life.' },
];

export default function WhyChooseSection() {
  const { ref, inView } = useInView({ triggerOnce: true });

  return (
    <section className="section-padding bg-gradient-to-br from-sage-50 to-cream-100 dark:from-cocoa-900 dark:to-cocoa-800">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <h2 className="section-heading">Why Choose Us?</h2>
          <p className="section-subheading">Because you deserve the absolute best</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="card p-8 text-center group cursor-default"
            >
              <motion.div
                className="text-5xl mb-4 inline-block"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
              >
                {feature.emoji}
              </motion.div>
              <h3 className="font-display text-xl font-bold text-sage-800 dark:text-choco-200 mb-3">
                {feature.title}
              </h3>
              <p className="text-sage-600 dark:text-choco-400 text-sm leading-relaxed">{feature.desc}</p>

              {/* Animated underline */}
              <div className="mt-4 h-0.5 w-0 group-hover:w-12 mx-auto bg-gradient-to-r from-sage-400 to-sage-600 dark:from-choco-400 dark:to-choco-600 transition-all duration-500 rounded-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
