import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const timeline = [
  { year: '2018', title: 'The Beginning', desc: 'Arpita started baking for family and friends, turning a passion into homemade magic.' },
  { year: '2020', title: 'First Orders', desc: 'Word spread fast! The first paid orders rolled in — custom birthday cakes and chocolate boxes.' },
  { year: '2022', title: 'Chocolate Artistry', desc: 'Expanded to premium handmade chocolates — truffles, pralines, and gift hampers.' },
  { year: '2024', title: 'Prince is Born', desc: '"Prince Home Made Cakes and Chocolates" officially launched, delighting hundreds of families.' },
];

function TimelineItem({ item, index }) {
  const { ref, inView } = useInView({ triggerOnce: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className={`flex items-center gap-6 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} mb-8`}
    >
      <div className={`flex-1 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
        <h4 className="font-display text-xl font-bold text-sage-800 dark:text-choco-200">{item.title}</h4>
        <p className="text-sm text-sage-600 dark:text-choco-400 mt-1 leading-relaxed">{item.desc}</p>
      </div>
      <div className="relative flex-shrink-0 flex flex-col items-center">
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-sage-400 to-sage-600 dark:from-choco-500 dark:to-choco-700 flex items-center justify-center shadow-lg z-10">
          <span className="font-display text-sm font-bold text-white">{item.year}</span>
        </div>
      </div>
      <div className="flex-1" />
    </motion.div>
  );
}

export default function AboutSection() {
  const { ref, inView } = useInView({ triggerOnce: true });

  return (
    <section id="about" className="section-padding bg-sage-50 dark:bg-cocoa-800">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="section-heading">Our Sweet Story</h2>
          <p className="section-subheading">Made with hands, baked with heart</p>
        </motion.div>

        {/* Owner card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="card p-8 md:p-12 mb-16 flex flex-col md:flex-row items-center gap-8"
        >
          <div className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden ring-4 ring-sage-200 dark:ring-choco-600 flex-shrink-0 bg-gradient-to-br from-sage-200 to-sage-400 dark:from-choco-700 dark:to-choco-500 flex items-center justify-center text-7xl shadow-xl">
            👩‍🍳
          </div>
          <div>
            <p className="font-accent text-lg text-sage-500 dark:text-choco-400 mb-1">Meet the Baker</p>
            <h3 className="font-display text-3xl md:text-4xl font-bold text-sage-800 dark:text-choco-200 mb-4">Arpita Singh</h3>
            <p className="text-sage-600 dark:text-choco-400 leading-relaxed text-base">
              From a small kitchen in Haldia to hundreds of happy hearts, Arpita Singh has turned her lifelong passion
              for baking into a thriving artisan business. Every cake she creates is a canvas; every chocolate is a tiny
              masterpiece. Using only the freshest locally-sourced ingredients and zero artificial preservatives, Arpita
              believes that real flavor comes from real love.
            </p>
            <div className="flex flex-wrap gap-3 mt-5">
              {['🌿 Fresh Ingredients', '🤲 Handmade', '💝 Made with Love', '⭐ 4.9 Rated'].map(tag => (
                <span key={tag} className="px-4 py-1.5 rounded-full text-xs font-semibold bg-sage-100 dark:bg-cocoa-700 text-sage-700 dark:text-choco-300 border border-sage-200 dark:border-cocoa-600">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-sage-300 to-sage-500 dark:from-choco-600 dark:to-choco-400 transform -translate-x-1/2" />
          {timeline.map((item, i) => <TimelineItem key={i} item={item} index={i} />)}
        </div>
      </div>
    </section>
  );
}
