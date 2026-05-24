import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import api from '../../lib/api';
import { openWhatsApp } from '../../lib/api';
import toast from 'react-hot-toast';
import { Phone, MapPin, MessageCircle } from 'lucide-react';

const occasions = [
  'Birthday', 'Anniversary', 'Wedding', 'Baby Shower', 'Corporate Event',
  'Festival Gifting', 'Valentine\'s Day', 'Custom Order', 'Other',
];

export default function ContactSection() {
  const [form, setForm] = useState({
    customerName: '', phone: '', whatsapp: '', occasionType: '',
    deliveryDate: '', orderDetails: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const { ref, inView } = useInView({ triggerOnce: true });

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/orders', form);
      toast.success('Order enquiry submitted! We\'ll contact you on WhatsApp soon 🎂');
      setForm({ customerName: '', phone: '', whatsapp: '', occasionType: '', deliveryDate: '', orderDetails: '' });
    } catch {
      toast.error('Failed to submit. Please try WhatsApp directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-sage-50 dark:bg-cocoa-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <h2 className="section-heading">Get In Touch</h2>
          <p className="section-subheading">Let's bake something magical together 🎉</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <div className="card p-6">
              <h3 className="font-display text-xl font-bold text-sage-800 dark:text-choco-200 mb-5">Contact Details</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-sage-100 dark:bg-cocoa-700 flex items-center justify-center">
                    <Phone className="text-sage-600 dark:text-choco-400" size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-sage-400 dark:text-choco-500">Phone</p>
                    <a href={`tel:${process.env.NEXT_PUBLIC_PHONE}`} className="font-semibold text-sage-700 dark:text-choco-300 hover:text-sage-500">
                      {process.env.NEXT_PUBLIC_PHONE || '+91-98765-43210'}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-green-50 dark:bg-green-900/20 flex items-center justify-center">
                    <MessageCircle className="text-green-600" size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-sage-400 dark:text-choco-500">WhatsApp Orders</p>
                    <button
                      onClick={() => openWhatsApp('Hello! I want to place an order.')}
                      className="font-semibold text-green-600 hover:text-green-500"
                    >
                      Message on WhatsApp
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-sage-100 dark:bg-cocoa-700 flex items-center justify-center">
                    <MapPin className="text-sage-600 dark:text-choco-400" size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-sage-400 dark:text-choco-500">Location</p>
                    <p className="font-semibold text-sage-700 dark:text-choco-300">
                      {process.env.NEXT_PUBLIC_ADDRESS || 'Haldia, West Bengal, India'}
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => openWhatsApp('Hi! I want to place an order with Prince Home Made Cakes!')}
                className="whatsapp-btn w-full justify-center mt-6 py-3"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                </svg>
                Chat on WhatsApp
              </button>
            </div>

            {/* Map */}
            <div className="card overflow-hidden h-48">
              <iframe
                src={process.env.NEXT_PUBLIC_MAPS_EMBED_URL || 'https://maps.google.com/maps?q=Haldia,West+Bengal&output=embed'}
                className="w-full h-full border-0"
                loading="lazy"
                title="Location Map"
              />
            </div>
          </motion.div>

          {/* Order Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="card p-8"
          >
            <h3 className="font-display text-xl font-bold text-sage-800 dark:text-choco-200 mb-6">
              📋 Order Enquiry Form
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                name="customerName" value={form.customerName} onChange={handleChange}
                placeholder="Your Full Name *" required
                className="w-full px-4 py-3 rounded-xl border border-sage-200 dark:border-cocoa-600 bg-white dark:bg-cocoa-800 text-sage-800 dark:text-choco-200 focus:outline-none focus:ring-2 focus:ring-sage-400 dark:focus:ring-choco-500 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  name="phone" value={form.phone} onChange={handleChange}
                  placeholder="Phone Number *" required
                  className="px-4 py-3 rounded-xl border border-sage-200 dark:border-cocoa-600 bg-white dark:bg-cocoa-800 text-sage-800 dark:text-choco-200 focus:outline-none focus:ring-2 focus:ring-sage-400 dark:focus:ring-choco-500 text-sm"
                />
                <input
                  name="whatsapp" value={form.whatsapp} onChange={handleChange}
                  placeholder="WhatsApp Number"
                  className="px-4 py-3 rounded-xl border border-sage-200 dark:border-cocoa-600 bg-white dark:bg-cocoa-800 text-sage-800 dark:text-choco-200 focus:outline-none focus:ring-2 focus:ring-sage-400 dark:focus:ring-choco-500 text-sm"
                />
              </div>
              <select
                name="occasionType" value={form.occasionType} onChange={handleChange} required
                className="w-full px-4 py-3 rounded-xl border border-sage-200 dark:border-cocoa-600 bg-white dark:bg-cocoa-800 text-sage-800 dark:text-choco-200 focus:outline-none focus:ring-2 focus:ring-sage-400 dark:focus:ring-choco-500 text-sm"
              >
                <option value="">Select Occasion *</option>
                {occasions.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
              <input
                type="date" name="deliveryDate" value={form.deliveryDate} onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-sage-200 dark:border-cocoa-600 bg-white dark:bg-cocoa-800 text-sage-800 dark:text-choco-200 focus:outline-none focus:ring-2 focus:ring-sage-400 dark:focus:ring-choco-500 text-sm"
              />
              <textarea
                name="orderDetails" value={form.orderDetails} onChange={handleChange}
                placeholder="Describe your order — flavor, design, size, message... *" required rows={4}
                className="w-full px-4 py-3 rounded-xl border border-sage-200 dark:border-cocoa-600 bg-white dark:bg-cocoa-800 text-sage-800 dark:text-choco-200 focus:outline-none focus:ring-2 focus:ring-sage-400 dark:focus:ring-choco-500 text-sm resize-none"
              />
              <button type="submit" disabled={submitting} className="btn-primary w-full">
                {submitting ? '⏳ Submitting...' : '🎂 Submit Enquiry'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
