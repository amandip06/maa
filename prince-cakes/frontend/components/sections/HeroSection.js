import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { openWhatsApp } from '../../lib/api';

function Particles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const isDark = document.documentElement.classList.contains('dark');
    const emojis = ['🎂', '🍰', '🍫', '🧁', '🍬', '✨', '🌸', '💝'];
    const particles = Array.from({ length: 25 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
      size: 14 + Math.random() * 18,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: -0.2 - Math.random() * 0.5,
      opacity: 0.3 + Math.random() * 0.5,
    }));

    let rafId;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        ctx.globalAlpha = p.opacity;
        ctx.font = `${p.size}px serif`;
        ctx.fillText(p.emoji, p.x, p.y);
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.y < -30) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
        if (p.x < -30) p.x = canvas.width + 10;
        if (p.x > canvas.width + 30) p.x = -10;
      });
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);
    return () => { cancelAnimationFrame(rafId); window.removeEventListener('resize', handleResize); };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

export default function HeroSection() {
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };
  const childVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-bg">
      <Particles />

      {/* Decorative blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl opacity-30 bg-sage-200 dark:bg-choco-800 animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl opacity-20 bg-cream-300 dark:bg-choco-700 animate-float-delayed" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-24 md:py-32 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          {/* Badge */}
          <motion.div variants={childVariants}>
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold
                           bg-white/70 dark:bg-choco-800/70 backdrop-blur-sm
                           text-sage-700 dark:text-choco-300
                           border border-sage-200 dark:border-choco-600 shadow-sm">
              ✨ Handmade with Love in Haldia
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            variants={childVariants}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-black leading-tight text-sage-900 dark:text-choco-100"
          >
            Prince
            <br />
            <span className="font-accent font-normal text-4xl md:text-6xl text-sage-600 dark:text-choco-400">
              Home Made
            </span>
            <br />
            <span className="bg-gradient-to-r from-sage-500 via-sage-700 to-sage-500 dark:from-choco-400 dark:via-choco-200 dark:to-choco-400 bg-clip-text text-transparent">
              Cakes & Chocolates
            </span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            variants={childVariants}
            className="max-w-xl text-lg md:text-xl text-sage-600 dark:text-choco-400 font-light leading-relaxed"
          >
            Every bite is a celebration 🎉 — premium handmade cakes, artisan chocolates & custom creations crafted by{' '}
            <span className="font-accent font-semibold text-sage-700 dark:text-choco-300 text-2xl">Arpita Singh</span>
          </motion.p>

          {/* CTAs */}
          <motion.div variants={childVariants} className="flex flex-wrap items-center justify-center gap-4 mt-4">
            <a href="#products" className="btn-primary text-base">
              🛍️ Explore Menu
            </a>
            <button
              onClick={() => openWhatsApp('Hi! I want to place an order with Prince Home Made Cakes!')}
              className="whatsapp-btn text-base px-8 py-3"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
              </svg>
              Order on WhatsApp
            </button>
          </motion.div>

          {/* Floating emoji strip */}
          <motion.div
            variants={childVariants}
            className="flex items-center gap-6 mt-8 text-4xl"
          >
            {['🎂', '🍫', '🧁', '🍰', '🎁'].map((emoji, i) => (
              <span
                key={i}
                className="animate-bounce-gentle drop-shadow-lg"
                style={{ animationDelay: `${i * 0.2}s` }}
              >
                {emoji}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-sage-400 dark:text-choco-500"
      >
        <div className="flex flex-col items-center gap-1 text-xs">
          <span>Scroll down</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </motion.div>
    </section>
  );
}
