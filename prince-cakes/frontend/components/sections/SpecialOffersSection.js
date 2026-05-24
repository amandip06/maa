import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { openWhatsApp } from '../../lib/api';

const offers = [
  {
    emoji: '🎁',
    title: 'Bulk Order Discount',
    subtitle: 'Orders above ₹5,000',
    desc: 'Get exclusive discounts on large orders — perfect for weddings, corporates, and festivals.',
    badge: 'Special',
    badgeColor: 'from-purple-400 to-purple-600',
    cta: 'Get Bulk Quote',
    bg: 'from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20',
    border: 'border-purple-200 dark:border-purple-700',
  },
  {
    emoji: '🎂🍫',
    title: 'Cake + Chocolate Combo',
    subtitle: 'Save ₹200',
    desc: 'Order any cake along with a chocolate box and save ₹200 instantly. A perfect gifting combo!',
    badge: '₹200 OFF',
    badgeColor: 'from-green-400 to-green-600',
    cta: 'Order Combo',
    bg: 'from-green-50 to-emerald-100 dark:from-green-900/20 dark:to-emerald-800/20',
    border: 'border-green-200 dark:border-green-700',
  },
  {
    emoji: '🎊',
    title: 'Festival Special',
    subtitle: 'Limited Time Offers',
    desc: 'Special pricing on Diwali, Dussehra, Christmas, and all major festivals. Pre-book early!',
    badge: 'Festive',
    badgeColor: 'from-amber-400 to-orange-500',
    cta: 'Check Festival Deals',
    bg: 'from-amber-50 to-orange-100 dark:from-amber-900/20 dark:to-orange-800/20',
    border: 'border-amber-200 dark:border-amber-700',
  },
  {
    emoji: '🍫🍫',
    title: 'Chocolate Gift Hamper',
    subtitle: 'Starting ₹999',
    desc: 'Curated gift hampers with 4–8 varieties of handmade chocolates — beautifully packaged.',
    badge: 'Gift Ready',
    badgeColor: 'from-rose-400 to-rose-600',
    cta: 'Order Hamper',
    bg: 'from-rose-50 to-pink-100 dark:from-rose-900/20 dark:to-pink-800/20',
    border: 'border-rose-200 dark:border-rose-700',
  },
];

export default function SpecialOffersSection() {
  const { ref, inView } = useInView({ triggerOnce: true });

  return (
    <section className="section-padding bg-sage-50 dark:bg-cocoa-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <h2 className="section-heading">Special Offers & Combos</h2>
          <p className="section-subheading">Sweet deals for every occasion 🎉</p>
        </motion.div>

        {/* Animated marquee banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="mb-10 overflow-hidden rounded-2xl bg-gradient-to-r from-sage-600 to-sage-800 dark:from-choco-700 dark:to-choco-900 py-3 px-4"
        >
          <div className="flex items-center gap-8 animate-[marquee_20s_linear_infinite] whitespace-nowrap">
            {[
              '🎂 Custom Cakes Available',
              '🍫 Handmade Chocolates',
              '🎁 Bulk Order Discounts',
              '🚚 Home Delivery',
              '⭐ 4.9 Customer Rating',
              '💝 Made with Love',
              '🎊 Festival Specials',
              '✨ WhatsApp Orders Welcome',
            ].concat([
              '🎂 Custom Cakes Available',
              '🍫 Handmade Chocolates',
              '🎁 Bulk Order Discounts',
              '🚚 Home Delivery',
            ]).map((text, i) => (
              <span key={i} className="text-white font-semibold text-sm">
                {text}
                <span className="mx-4 text-sage-300 dark:text-choco-400">•</span>
              </span>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {offers.map((offer, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className={`relative overflow-hidden rounded-3xl border p-7 bg-gradient-to-br ${offer.bg} ${offer.border} cursor-default`}
            >
              {/* Badge */}
              <span className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${offer.badgeColor} shadow`}>
                {offer.badge}
              </span>

              <div className="text-4xl mb-4">{offer.emoji}</div>
              <h3 className="font-display text-xl font-bold text-sage-800 dark:text-choco-200 mb-1">
                {offer.title}
              </h3>
              <p className="font-accent text-lg text-sage-600 dark:text-choco-400 mb-3">
                {offer.subtitle}
              </p>
              <p className="text-sm text-sage-600 dark:text-choco-400 leading-relaxed mb-5">
                {offer.desc}
              </p>
              <button
                onClick={() => openWhatsApp(`Hi! I'm interested in the ${offer.title} offer. Please share more details.`)}
                className="whatsapp-btn text-sm"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                </svg>
                {offer.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
