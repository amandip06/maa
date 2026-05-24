import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useAdmin } from '../../context/AdminContext';
import api from '../../lib/api';
import toast from 'react-hot-toast';
import { Trash2, Star } from 'lucide-react';
import { format } from 'date-fns';

function StarRating({ rating, interactive = false, onChange }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map(star => (
        <button
          key={star}
          type={interactive ? 'button' : 'submit'}
          disabled={!interactive}
          onMouseEnter={() => interactive && setHover(star)}
          onMouseLeave={() => interactive && setHover(0)}
          onClick={() => interactive && onChange?.(star)}
          className={`text-2xl transition-transform ${interactive ? 'hover:scale-125 cursor-pointer' : 'cursor-default'}`}
        >
          {star <= (hover || rating) ? '⭐' : '☆'}
        </button>
      ))}
    </div>
  );
}

function ReviewCard({ review, isAdmin, onDelete }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="card p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sage-300 to-sage-500 dark:from-choco-600 dark:to-choco-400 flex items-center justify-center text-white font-bold font-display text-lg">
              {review.customerName.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="font-semibold text-sage-800 dark:text-choco-200 text-sm">{review.customerName}</p>
              <p className="text-xs text-sage-400 dark:text-choco-500">{format(new Date(review.createdAt), 'MMM d, yyyy')}</p>
            </div>
          </div>
          <StarRating rating={review.rating} />
          <p className="text-sage-600 dark:text-choco-400 text-sm mt-3 leading-relaxed">{review.message}</p>
        </div>
        {isAdmin && (
          <button onClick={() => onDelete(review._id)} className="text-red-400 hover:text-red-500 flex-shrink-0">
            <Trash2 size={16} />
          </button>
        )}
      </div>
    </motion.div>
  );
}

export default function ReviewsSection() {
  const [reviews, setReviews] = useState([]);
  const [total, setTotal] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ customerName: '', rating: 0, message: '' });
  const [submitting, setSubmitting] = useState(false);
  const { isAdmin } = useAdmin();
  const { ref, inView } = useInView({ triggerOnce: true });

  const fetchReviews = (all = false) => {
    const params = all ? { all: true } : { limit: 3 };
    api.get('/reviews', { params }).then(r => {
      setReviews(r.data.data || []);
      setTotal(r.data.total || 0);
      setLoading(false);
    }).catch(() => setLoading(false));
  };

  useEffect(() => { fetchReviews(showAll); }, [showAll]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.rating) return toast.error('Please select a star rating');
    setSubmitting(true);
    try {
      await api.post('/reviews', form);
      toast.success('Thank you! Your review is under moderation 💝');
      setForm({ customerName: '', rating: 0, message: '' });
    } catch {
      toast.error('Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this review?')) return;
    await api.delete(`/reviews/${id}`);
    toast.success('Deleted');
    fetchReviews(showAll);
  };

  const handleApprove = async (id, isApproved) => {
    await api.put(`/reviews/${id}`, { isApproved });
    toast.success(isApproved ? 'Approved!' : 'Unapproved');
    fetchReviews(showAll);
  };

  return (
    <section id="reviews" className="section-padding bg-sage-50 dark:bg-cocoa-900">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <h2 className="section-heading">What Our Customers Say</h2>
          <p className="section-subheading">Real love, real reviews ❤️</p>
        </motion.div>

        {/* Reviews list */}
        {loading ? (
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {[...Array(3)].map((_, i) => <div key={i} className="card h-40 animate-pulse bg-sage-100 dark:bg-cocoa-800" />)}
          </div>
        ) : (
          <AnimatePresence>
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              {reviews.map(review => (
                <ReviewCard
                  key={review._id}
                  review={review}
                  isAdmin={isAdmin}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </AnimatePresence>
        )}

        {total > 3 && (
          <div className="text-center mb-10">
            <button
              onClick={() => setShowAll(v => !v)}
              className="btn-secondary"
            >
              {showAll ? 'Show Less' : `Show All Reviews (${total})`}
            </button>
          </div>
        )}

        {/* Admin pending reviews */}
        {isAdmin && (
          <AdminPendingReviews onApprove={handleApprove} onDelete={handleDelete} />
        )}

        {/* Submit review form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="card p-8 mt-10"
        >
          <h3 className="font-display text-2xl font-bold text-sage-800 dark:text-choco-200 mb-6 text-center">
            Share Your Experience 💝
          </h3>
          <form onSubmit={handleSubmit} className="space-y-5">
            <input
              type="text"
              placeholder="Your Name *"
              required
              value={form.customerName}
              onChange={e => setForm(f => ({ ...f, customerName: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl border border-sage-200 dark:border-cocoa-600 bg-white dark:bg-cocoa-800 text-sage-800 dark:text-choco-200 focus:outline-none focus:ring-2 focus:ring-sage-400 dark:focus:ring-choco-500"
            />
            <div>
              <p className="text-sm font-semibold text-sage-600 dark:text-choco-400 mb-2">Your Rating *</p>
              <StarRating rating={form.rating} interactive onChange={r => setForm(f => ({ ...f, rating: r }))} />
            </div>
            <textarea
              placeholder="Tell us about your experience... *"
              required
              rows={4}
              value={form.message}
              onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl border border-sage-200 dark:border-cocoa-600 bg-white dark:bg-cocoa-800 text-sage-800 dark:text-choco-200 focus:outline-none focus:ring-2 focus:ring-sage-400 dark:focus:ring-choco-500 resize-none"
            />
            <button type="submit" disabled={submitting} className="btn-primary w-full">
              {submitting ? 'Submitting...' : '✨ Submit Review'}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

function AdminPendingReviews({ onApprove, onDelete }) {
  const [pending, setPending] = useState([]);

  useEffect(() => {
    api.get('/reviews/admin/all').then(r => {
      setPending((r.data.data || []).filter(r => !r.isApproved));
    }).catch(() => {});
  }, []);

  if (!pending.length) return null;

  return (
    <div className="card p-6 mb-6 border-2 border-amber-300 dark:border-amber-600">
      <h4 className="font-display font-bold text-amber-700 dark:text-amber-400 mb-4">
        ⏳ Pending Reviews ({pending.length})
      </h4>
      <div className="space-y-3">
        {pending.map(r => (
          <div key={r._id} className="flex items-start gap-4 p-4 rounded-xl bg-amber-50 dark:bg-amber-900/10">
            <div className="flex-1">
              <p className="font-semibold text-sm">{r.customerName}</p>
              <p className="text-sm text-sage-600 dark:text-choco-400">{r.message}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => onApprove(r._id, true)} className="px-3 py-1 rounded-full bg-green-500 text-white text-xs">Approve</button>
              <button onClick={() => onDelete(r._id)} className="px-3 py-1 rounded-full bg-red-500 text-white text-xs">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
