import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import api from '../../lib/api';
import { ChevronDown } from 'lucide-react';

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
      className="border border-sage-200 dark:border-cocoa-600 rounded-2xl overflow-hidden"
    >
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between p-5 text-left bg-white dark:bg-cocoa-800 hover:bg-sage-50 dark:hover:bg-cocoa-700 transition-colors"
      >
        <span className="font-display font-semibold text-sage-800 dark:text-choco-200 pr-4">{faq.question}</span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <ChevronDown className="text-sage-500 dark:text-choco-400 flex-shrink-0" size={20} />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="p-5 pt-0 text-sage-600 dark:text-choco-400 text-sm leading-relaxed bg-white dark:bg-cocoa-800 border-t border-sage-100 dark:border-cocoa-700">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQSection() {
  const [faqs, setFaqs] = useState([]);
  const { ref, inView } = useInView({ triggerOnce: true });

  useEffect(() => {
    api.get('/faqs').then(r => setFaqs(r.data.data || [])).catch(() => {});
  }, []);

  return (
    <section className="section-padding">
      <div className="max-w-3xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <h2 className="section-heading">Got Questions?</h2>
          <p className="section-subheading">We Have Answers! 🍰</p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem key={faq._id || i} faq={faq} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-10"
        >
          <p className="text-sage-600 dark:text-choco-400 mb-4">Still have questions?</p>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            💬 Contact Us
          </button>
        </motion.div>
      </div>
    </section>
  );
}
