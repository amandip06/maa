import { motion } from 'framer-motion';
import { openWhatsApp, getImageUrl } from '../../lib/api';

export default function ProductCard({ product }) {
  const { name, description, price, offerBadge, discountPercent, image, category } = product;
  const discountedPrice = discountPercent ? Math.round(price * (1 - discountPercent / 100)) : null;

  const handleWhatsApp = () => {
    openWhatsApp(`Hi! I'm interested in ordering: ${name} (₹${discountedPrice || price}). Please share more details.`);
  };

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className="card group flex flex-col"
    >
      {/* Image */}
      <div className="relative overflow-hidden h-52">
        <img
          src={getImageUrl(image)}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
          onError={e => { e.target.src = `https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop&q=80`; }}
        />
        {offerBadge && (
          <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow">
            {offerBadge}
          </span>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 gap-3">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-sage-500 dark:text-choco-400">
            {category}
          </span>
          <h3 className="font-display text-lg font-bold text-sage-800 dark:text-choco-200 mt-1">{name}</h3>
          <p className="text-sm text-sage-600 dark:text-choco-400 mt-1 leading-relaxed line-clamp-2">{description}</p>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <div>
            {discountedPrice ? (
              <div>
                <span className="text-xs line-through text-sage-400 dark:text-choco-500">₹{price}</span>
                <div className="text-xl font-bold text-sage-700 dark:text-choco-300">₹{discountedPrice}</div>
              </div>
            ) : (
              <div className="text-xl font-bold text-sage-700 dark:text-choco-300">₹{price}</div>
            )}
          </div>

          <button onClick={handleWhatsApp} className="whatsapp-btn">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
            </svg>
            Order
          </button>
        </div>
      </div>
    </motion.div>
  );
}
