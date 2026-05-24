import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const steps = [
  { step: 1, emoji: '🛍️', title: 'Choose Your Item', desc: 'Browse our menu of cakes, chocolates, and custom creations. Find something that makes your heart sing!' },
  { step: 2, emoji: '💬', title: 'Customize via WhatsApp', desc: 'Message us with your order details — flavor, size, design, and delivery date. We make it exactly how you want.' },
  { step: 3, emoji: '✅', title: 'Confirm & Pay', desc: 'Once we confirm availability, complete payment via UPI, bank transfer, or cash. Easy and secure.' },
  { step: 4, emoji: '🚚', title: 'Delivery or Pickup', desc: 'We deliver fresh to your door or you can pick up from our location. Your sweet treat arrives on time!' },
];

export default function HowItWorksSection() {
  const { ref, inView } = useInView({ triggerOnce: true });

  return (
    <section className="section-padding bg-gradient-to-br from-cream-100 to-sage-50 dark:from-cocoa-800 dark:to-cocoa-900">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <h2 className="section-heading">How It Works</h2>
          <p className="section-subheading">4 simple steps to your perfect sweet</p>
        </motion.div>

        <div className="relative">
          {/* Connector line on desktop */}
          <div className="hidden md:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-sage-300 via-sage-500 to-sage-300 dark:from-choco-600 dark:via-choco-400 dark:to-choco-600" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Arrow for mobile */}
                {i < 3 && (
                  <div className="md:hidden text-3xl mb-4 text-sage-400 dark:text-choco-500 self-center rotate-90">
                    ↓
                  </div>
                )}

                <div className="relative z-10 w-28 h-28 rounded-full bg-white dark:bg-cocoa-700 shadow-xl border-4 border-sage-200 dark:border-choco-600 flex items-center justify-center mb-5 group hover:scale-110 transition-transform">
                  <span className="text-4xl">{s.emoji}</span>
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-sage-500 dark:bg-choco-500 text-white text-sm font-bold font-display flex items-center justify-center shadow-md">
                    {s.step}
                  </span>
                </div>
                <h4 className="font-display text-lg font-bold text-sage-800 dark:text-choco-200 mb-2">{s.title}</h4>
                <p className="text-sm text-sage-600 dark:text-choco-400 leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
