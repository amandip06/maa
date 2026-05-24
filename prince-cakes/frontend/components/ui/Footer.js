import { openWhatsApp } from '../../lib/api';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-sage-800 dark:bg-cocoa-900 text-sage-100 dark:text-choco-200 pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 mb-12">
        <div className="md:col-span-2">
          <h3 className="font-display text-2xl font-bold text-white mb-2">🎂 Prince Home Made</h3>
          <p className="font-accent text-lg text-sage-300 dark:text-choco-400 mb-4">Cakes & Chocolates</p>
          <p className="text-sm leading-relaxed text-sage-200 dark:text-choco-300 mb-6 max-w-sm">
            Crafted with love by Arpita Singh — every bite tells a story of passion, fresh ingredients, and handmade perfection.
          </p>
          <button
            onClick={() => openWhatsApp('Hello! I want to place an order.')}
            className="whatsapp-btn inline-flex"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
            </svg>
            Chat on WhatsApp
          </button>
        </div>

        <div>
          <h4 className="font-display font-bold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {['#home', '#about', '#products', '#gallery', '#reviews', '#contact'].map(href => (
              <li key={href}>
                <a href={href} className="text-sage-300 dark:text-choco-400 hover:text-white transition-colors capitalize">
                  {href.replace('#', '')}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-white mb-4">Contact</h4>
          <div className="space-y-3 text-sm text-sage-300 dark:text-choco-400">
            <p>📍 {process.env.NEXT_PUBLIC_ADDRESS || 'Haldia, West Bengal, India'}</p>
            <p>📞 {process.env.NEXT_PUBLIC_PHONE || '+91-98765-43210'}</p>
            <p>💬 WhatsApp Orders Available</p>
            <p className="font-accent text-base text-sage-200 dark:text-choco-300">
              Made with ❤️ by Arpita Singh
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-sage-700 dark:border-cocoa-700 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-sage-400 dark:text-choco-500">
          © {year} Prince Home Made Cakes and Chocolates. All rights reserved.
        </p>
        <p className="text-sm text-sage-400 dark:text-choco-500">
          Crafted with passion 🎂✨
        </p>
      </div>
    </footer>
  );
}
