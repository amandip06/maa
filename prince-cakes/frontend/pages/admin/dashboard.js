import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { motion, AnimatePresence } from 'framer-motion';
import { useAdmin } from '../../context/AdminContext';
import { useTheme } from '../../context/ThemeContext';
import { useDropzone } from 'react-dropzone';
import api, { getImageUrl } from '../../lib/api';
import toast from 'react-hot-toast';
import {
  LayoutDashboard, Package, Image, Star, ShoppingBag,
  HelpCircle, BarChart2, LogOut, Plus, Trash2, Edit,
  CheckCircle, XCircle, Upload, Save, ChevronRight, Menu, X
} from 'lucide-react';

// ─── Sidebar tabs ────────────────────────────────────────────────────────────
const tabs = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'products',  label: 'Products',  icon: Package },
  { id: 'gallery',   label: 'Gallery',   icon: Image },
  { id: 'reviews',   label: 'Reviews',   icon: Star },
  { id: 'orders',    label: 'Orders',    icon: ShoppingBag },
  { id: 'faqs',      label: 'FAQs',      icon: HelpCircle },
  { id: 'stats',     label: 'Stats',     icon: BarChart2 },
];

// ─── Small helpers ────────────────────────────────────────────────────────────
function Loader() {
  return (
    <div className="flex items-center justify-center py-20">
      <span className="w-8 h-8 border-2 border-sage-200 border-t-sage-500 dark:border-choco-700 dark:border-t-choco-400 rounded-full animate-spin" />
    </div>
  );
}

function EmptyState({ msg }) {
  return (
    <div className="text-center py-16 text-sage-400 dark:text-choco-500">
      <span className="text-5xl block mb-3">📭</span>
      <p>{msg}</p>
    </div>
  );
}

// ─── Dashboard Overview ───────────────────────────────────────────────────────
function DashboardTab() {
  const [counts, setCounts] = useState({});
  useEffect(() => {
    Promise.all([
      api.get('/products').then(r => r.data.data?.length || 0),
      api.get('/gallery').then(r => r.data.data?.length || 0),
      api.get('/reviews/admin/all').then(r => r.data.data?.length || 0),
      api.get('/orders').then(r => r.data.data?.length || 0),
    ]).then(([products, gallery, reviews, orders]) => {
      setCounts({ products, gallery, reviews, orders });
    }).catch(() => {});
  }, []);

  const cards = [
    { label: 'Products', value: counts.products ?? '—', emoji: '🎂', color: 'from-sage-400 to-sage-600' },
    { label: 'Gallery Photos', value: counts.gallery ?? '—', emoji: '📷', color: 'from-blue-400 to-blue-600' },
    { label: 'Reviews', value: counts.reviews ?? '—', emoji: '⭐', color: 'from-amber-400 to-amber-600' },
    { label: 'Enquiries', value: counts.orders ?? '—', emoji: '📋', color: 'from-rose-400 to-rose-600' },
  ];

  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-sage-800 dark:text-choco-200 mb-6">Dashboard Overview</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map(c => (
          <div key={c.label} className={`rounded-2xl p-6 text-white bg-gradient-to-br ${c.color} shadow-lg`}>
            <div className="text-3xl mb-2">{c.emoji}</div>
            <div className="font-display text-3xl font-black">{c.value}</div>
            <div className="text-sm opacity-80 mt-1">{c.label}</div>
          </div>
        ))}
      </div>
      <div className="card p-6">
        <h3 className="font-display font-bold text-sage-800 dark:text-choco-200 mb-3">Quick Tips</h3>
        <ul className="text-sm text-sage-600 dark:text-choco-400 space-y-2">
          <li>• Use the <strong>Products</strong> tab to add, edit or remove menu items.</li>
          <li>• Upload new cake/chocolate photos in <strong>Gallery</strong> — newest appears first automatically.</li>
          <li>• Approve or delete customer reviews in the <strong>Reviews</strong> tab.</li>
          <li>• View and update order enquiry statuses in <strong>Orders</strong>.</li>
          <li>• Update animated counter values in <strong>Stats</strong>.</li>
        </ul>
      </div>
    </div>
  );
}

// ─── Products Tab ─────────────────────────────────────────────────────────────
function ProductsTab() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name:'', description:'', price:'', category:'cake', offerBadge:'', discountPercent:0, isFeatured:false, isBestSeller:false, isSpotlight:false });
  const [imageFile, setImageFile] = useState(null);
  const [saving, setSaving] = useState(false);

  const fetch = () => api.get('/products').then(r => { setProducts(r.data.data || []); setLoading(false); }).catch(() => setLoading(false));
  useEffect(fetch, []);

  const openNew = () => { setEditing(null); setForm({ name:'', description:'', price:'', category:'cake', offerBadge:'', discountPercent:0, isFeatured:false, isBestSeller:false, isSpotlight:false }); setImageFile(null); setShowForm(true); };
  const openEdit = (p) => { setEditing(p); setForm({ ...p }); setImageFile(null); setShowForm(true); };

  const handleSave = async () => {
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (imageFile) fd.append('image', imageFile);
      if (editing) await api.put(`/products/${editing._id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      else await api.post('/products', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success(editing ? 'Product updated!' : 'Product added!');
      setShowForm(false); fetch();
    } catch { toast.error('Save failed'); } finally { setSaving(false); }
  };

  const del = async (id) => {
    if (!confirm('Delete this product?')) return;
    await api.delete(`/products/${id}`);
    toast.success('Deleted'); fetch();
  };

  const categories = ['cake', 'chocolate', 'custom', 'celebration'];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-2xl font-bold text-sage-800 dark:text-choco-200">Products</h2>
        <button onClick={openNew} className="btn-primary flex items-center gap-2 py-2 px-5">
          <Plus size={18} /> Add Product
        </button>
      </div>

      {/* Form modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
            onClick={e => e.target === e.currentTarget && setShowForm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 40 }}
              className="bg-white dark:bg-cocoa-800 rounded-3xl p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto modal-scroll shadow-2xl"
            >
              <h3 className="font-display text-xl font-bold text-sage-800 dark:text-choco-200 mb-6">
                {editing ? 'Edit Product' : 'Add New Product'}
              </h3>
              <div className="space-y-4">
                <input value={form.name} onChange={e => setForm(f=>({...f,name:e.target.value}))} placeholder="Product Name *" className="input-field w-full" />
                <textarea value={form.description} onChange={e => setForm(f=>({...f,description:e.target.value}))} placeholder="Description *" rows={3} className="input-field w-full resize-none" />
                <div className="grid grid-cols-2 gap-3">
                  <input type="number" value={form.price} onChange={e => setForm(f=>({...f,price:e.target.value}))} placeholder="Price (₹) *" className="input-field" />
                  <select value={form.category} onChange={e => setForm(f=>({...f,category:e.target.value}))} className="input-field">
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input value={form.offerBadge} onChange={e => setForm(f=>({...f,offerBadge:e.target.value}))} placeholder="Offer Badge (optional)" className="input-field" />
                  <input type="number" value={form.discountPercent} onChange={e => setForm(f=>({...f,discountPercent:e.target.value}))} placeholder="Discount %" className="input-field" />
                </div>
                <div className="flex flex-wrap gap-4 text-sm">
                  {[['isFeatured','Featured'],['isBestSeller','Best Seller'],['isSpotlight','Spotlight']].map(([key,label]) => (
                    <label key={key} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={!!form[key]} onChange={e => setForm(f=>({...f,[key]:e.target.checked}))} className="rounded" />
                      <span className="text-sage-700 dark:text-choco-300">{label}</span>
                    </label>
                  ))}
                </div>
                <div>
                  <label className="text-sm text-sage-600 dark:text-choco-400 mb-2 block">Product Image</label>
                  <input type="file" accept="image/*" onChange={e => setImageFile(e.target.files[0])} className="text-sm text-sage-600 dark:text-choco-400" />
                  {editing?.image && !imageFile && (
                    <img src={getImageUrl(editing.image)} alt="" className="mt-2 h-20 rounded-lg object-cover" />
                  )}
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={handleSave} disabled={saving} className="btn-primary flex items-center gap-2 flex-1 justify-center">
                  {saving ? <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> : <Save size={16} />}
                  {saving ? 'Saving…' : 'Save Product'}
                </button>
                <button onClick={() => setShowForm(false)} className="btn-secondary px-5">Cancel</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {loading ? <Loader /> : products.length === 0 ? <EmptyState msg="No products yet. Add your first!" /> : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {products.map(p => (
            <div key={p._id} className="card p-4 flex gap-4">
              <img src={getImageUrl(p.image)} alt={p.name} className="w-20 h-20 object-cover rounded-xl flex-shrink-0" onError={e => { e.target.src = 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=80&h=80&fit=crop'; }} />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-sm text-sage-800 dark:text-choco-200 truncate">{p.name}</p>
                    <p className="text-xs text-sage-500 dark:text-choco-400 capitalize">{p.category} • ₹{p.price}</p>
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    <button onClick={() => openEdit(p)} className="p-1.5 rounded-lg hover:bg-sage-100 dark:hover:bg-cocoa-700 text-sage-600 dark:text-choco-400">
                      <Edit size={14} />
                    </button>
                    <button onClick={() => del(p._id)} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-400">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {p.isFeatured && <span className="badge-sm bg-sage-100 text-sage-600 dark:bg-sage-900/30 dark:text-sage-400">Featured</span>}
                  {p.isBestSeller && <span className="badge-sm bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400">Bestseller</span>}
                  {p.isSpotlight && <span className="badge-sm bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400">Spotlight</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <style jsx>{`
        .input-field {
          @apply px-4 py-3 rounded-xl border border-sage-200 dark:border-cocoa-600 bg-white dark:bg-cocoa-900
                 text-sage-800 dark:text-choco-200 focus:outline-none focus:ring-2 focus:ring-sage-400 dark:focus:ring-choco-500 text-sm;
        }
        .badge-sm {
          @apply px-2 py-0.5 rounded-full text-xs font-semibold;
        }
      `}</style>
    </div>
  );
}

// ─── Gallery Tab ──────────────────────────────────────────────────────────────
function GalleryTab() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('cake');
  const [uploading, setUploading] = useState(false);

  const fetchAll = () => api.get('/gallery').then(r => { setItems(r.data.data || []); setLoading(false); }).catch(() => setLoading(false));
  useEffect(fetchAll, []);

  const onDrop = useCallback(async (files) => {
    setUploading(true);
    for (const file of files) {
      const fd = new FormData();
      fd.append('image', file);
      fd.append('category', category);
      fd.append('caption', file.name.replace(/\.[^.]+$/, ''));
      try { await api.post('/gallery', fd, { headers: { 'Content-Type': 'multipart/form-data' } }); }
      catch { toast.error(`Failed: ${file.name}`); }
    }
    toast.success('Uploaded!'); setUploading(false); fetchAll();
  }, [category]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, accept: { 'image/*': [] }, multiple: true });

  const del = async (id) => {
    if (!confirm('Delete image?')) return;
    await api.delete(`/gallery/${id}`);
    toast.success('Deleted'); fetchAll();
  };

  const updateCaption = async (id, caption) => {
    await api.put(`/gallery/${id}`, { caption });
    toast.success('Caption updated');
  };

  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-sage-800 dark:text-choco-200 mb-6">Gallery Management</h2>

      <div className="card p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <label className="text-sm font-semibold text-sage-700 dark:text-choco-300">Upload to category:</label>
          <select value={category} onChange={e => setCategory(e.target.value)} className="px-3 py-1.5 rounded-lg border border-sage-200 dark:border-cocoa-600 bg-white dark:bg-cocoa-800 text-sm text-sage-700 dark:text-choco-300">
            <option value="cake">Cakes</option>
            <option value="chocolate">Chocolates</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all ${
            isDragActive ? 'border-sage-500 bg-sage-50 dark:bg-cocoa-700' : 'border-sage-200 dark:border-cocoa-600 hover:border-sage-400'
          }`}
        >
          <input {...getInputProps()} />
          <Upload className="mx-auto mb-3 text-sage-400" size={36} />
          <p className="font-semibold text-sage-600 dark:text-choco-400">{uploading ? 'Uploading…' : isDragActive ? 'Drop here!' : 'Drag & drop or click to upload'}</p>
          <p className="text-xs text-sage-400 dark:text-choco-500 mt-1">Supports JPG, PNG, WEBP (max 5MB each)</p>
        </div>
      </div>

      {loading ? <Loader /> : items.length === 0 ? <EmptyState msg="No gallery images yet." /> : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map(item => (
            <div key={item._id} className="card overflow-hidden group">
              <div className="relative">
                <img src={getImageUrl(item.image)} alt={item.caption} className="w-full h-36 object-cover" onError={e => { e.target.src = 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=200&fit=crop'; }} />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button onClick={() => del(item._id)} className="p-2 bg-red-500 rounded-full text-white">
                    <Trash2 size={16} />
                  </button>
                </div>
                <span className="absolute bottom-1 left-1 px-2 py-0.5 rounded bg-black/60 text-white text-xs capitalize">{item.category}</span>
              </div>
              <div className="p-3">
                <input
                  defaultValue={item.caption}
                  onBlur={e => updateCaption(item._id, e.target.value)}
                  placeholder="Add caption…"
                  className="w-full text-xs bg-transparent text-sage-700 dark:text-choco-300 border-b border-sage-200 dark:border-cocoa-600 focus:outline-none focus:border-sage-400 pb-1"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Reviews Tab ──────────────────────────────────────────────────────────────
function ReviewsTab() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetch = () => api.get('/reviews/admin/all').then(r => { setReviews(r.data.data || []); setLoading(false); }).catch(() => setLoading(false));
  useEffect(fetch, []);

  const toggle = async (r) => {
    await api.put(`/reviews/${r._id}`, { isApproved: !r.isApproved });
    toast.success(r.isApproved ? 'Unapproved' : 'Approved!');
    fetch();
  };
  const del = async (id) => {
    if (!confirm('Delete?')) return;
    await api.delete(`/reviews/${id}`);
    toast.success('Deleted'); fetch();
  };

  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-sage-800 dark:text-choco-200 mb-6">Reviews</h2>
      {loading ? <Loader /> : reviews.length === 0 ? <EmptyState msg="No reviews yet." /> : (
        <div className="space-y-3">
          {reviews.map(r => (
            <div key={r._id} className={`card p-5 flex gap-4 ${!r.isApproved ? 'border-amber-300 dark:border-amber-600 bg-amber-50/50 dark:bg-amber-900/10' : ''}`}>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-sm text-sage-800 dark:text-choco-200">{r.customerName}</span>
                  <span className="text-amber-400">{'⭐'.repeat(r.rating)}</span>
                  {!r.isApproved && <span className="px-2 py-0.5 rounded-full text-xs bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">Pending</span>}
                </div>
                <p className="text-sm text-sage-600 dark:text-choco-400">{r.message}</p>
                <p className="text-xs text-sage-400 dark:text-choco-500 mt-1">{new Date(r.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="flex flex-col gap-2 flex-shrink-0">
                <button onClick={() => toggle(r)} className={`p-1.5 rounded-lg ${r.isApproved ? 'text-green-500 hover:bg-green-50 dark:hover:bg-green-900/20' : 'text-gray-400 hover:bg-sage-50'}`}>
                  {r.isApproved ? <CheckCircle size={18} /> : <XCircle size={18} />}
                </button>
                <button onClick={() => del(r._id)} className="p-1.5 rounded-lg text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Orders Tab ───────────────────────────────────────────────────────────────
const statusColors = {
  new: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  contacted: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  confirmed: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  delivered: 'bg-sage-100 text-sage-700 dark:bg-sage-900/30 dark:text-sage-400',
  cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

function OrdersTab() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  const fetch = () => api.get('/orders').then(r => { setOrders(r.data.data || []); setLoading(false); }).catch(() => setLoading(false));
  useEffect(fetch, []);

  const updateStatus = async (id, status) => {
    await api.put(`/orders/${id}`, { status });
    toast.success('Status updated'); fetch();
  };
  const del = async (id) => {
    if (!confirm('Delete enquiry?')) return;
    await api.delete(`/orders/${id}`);
    toast.success('Deleted'); fetch();
  };

  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-sage-800 dark:text-choco-200 mb-6">
        Order Enquiries <span className="text-base font-body font-normal text-sage-500 dark:text-choco-500">({orders.length})</span>
      </h2>
      {loading ? <Loader /> : orders.length === 0 ? <EmptyState msg="No enquiries yet." /> : (
        <div className="space-y-3">
          {orders.map(o => (
            <div key={o._id} className="card overflow-hidden">
              <button
                className="w-full p-5 flex items-center justify-between text-left hover:bg-sage-50 dark:hover:bg-cocoa-700 transition-colors"
                onClick={() => setExpanded(e => e === o._id ? null : o._id)}
              >
                <div>
                  <span className="font-semibold text-sm text-sage-800 dark:text-choco-200">{o.customerName}</span>
                  <span className="mx-2 text-sage-300 dark:text-choco-600">·</span>
                  <span className="text-sm text-sage-600 dark:text-choco-400">{o.occasionType}</span>
                  <span className="ml-3 text-xs text-sage-400">{new Date(o.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${statusColors[o.status]}`}>{o.status}</span>
                  <ChevronRight size={16} className={`text-sage-400 transition-transform ${expanded === o._id ? 'rotate-90' : ''}`} />
                </div>
              </button>
              <AnimatePresence>
                {expanded === o._id && (
                  <motion.div
                    initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 border-t border-sage-100 dark:border-cocoa-700 pt-4 space-y-3">
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                        <div><span className="text-xs text-sage-400">Phone</span><p className="font-medium text-sage-700 dark:text-choco-300">{o.phone}</p></div>
                        <div><span className="text-xs text-sage-400">WhatsApp</span><p className="font-medium text-sage-700 dark:text-choco-300">{o.whatsapp || o.phone}</p></div>
                        <div><span className="text-xs text-sage-400">Delivery Date</span><p className="font-medium text-sage-700 dark:text-choco-300">{o.deliveryDate ? new Date(o.deliveryDate).toLocaleDateString() : 'Not specified'}</p></div>
                      </div>
                      <div><span className="text-xs text-sage-400">Order Details</span><p className="text-sm text-sage-700 dark:text-choco-300 mt-1 bg-sage-50 dark:bg-cocoa-700 rounded-lg p-3">{o.orderDetails}</p></div>
                      <div className="flex items-center gap-3">
                        <label className="text-xs font-semibold text-sage-600 dark:text-choco-400">Status:</label>
                        <select
                          value={o.status}
                          onChange={e => updateStatus(o._id, e.target.value)}
                          className="px-3 py-1.5 rounded-lg border border-sage-200 dark:border-cocoa-600 bg-white dark:bg-cocoa-800 text-sm text-sage-700 dark:text-choco-300"
                        >
                          {Object.keys(statusColors).map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                        <button
                          onClick={() => window.open(`https://wa.me/${o.whatsapp?.replace(/\D/g,'')||o.phone?.replace(/\D/g,'')}`, '_blank')}
                          className="whatsapp-btn text-xs py-1.5 px-3"
                        >
                          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
                          Contact
                        </button>
                        <button onClick={() => del(o._id)} className="ml-auto text-red-400 hover:text-red-500 p-1.5"><Trash2 size={16} /></button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── FAQs Tab ─────────────────────────────────────────────────────────────────
function FAQsTab() {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ question: '', answer: '', sortOrder: 0 });
  const [editing, setEditing] = useState(null);

  const fetch = () => api.get('/faqs').then(r => { setFaqs(r.data.data || []); setLoading(false); }).catch(() => setLoading(false));
  useEffect(fetch, []);

  const save = async () => {
    try {
      if (editing) await api.put(`/faqs/${editing._id}`, form);
      else await api.post('/faqs', form);
      toast.success(editing ? 'Updated!' : 'Added!');
      setShowForm(false); setEditing(null); setForm({ question:'', answer:'', sortOrder:0 }); fetch();
    } catch { toast.error('Save failed'); }
  };
  const del = async (id) => {
    if (!confirm('Delete FAQ?')) return;
    await api.delete(`/faqs/${id}`);
    toast.success('Deleted'); fetch();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-2xl font-bold text-sage-800 dark:text-choco-200">FAQs</h2>
        <button onClick={() => { setEditing(null); setForm({ question:'', answer:'', sortOrder:0 }); setShowForm(true); }} className="btn-primary flex items-center gap-2 py-2 px-5">
          <Plus size={18} /> Add FAQ
        </button>
      </div>

      {showForm && (
        <div className="card p-6 mb-6">
          <h3 className="font-semibold mb-4 text-sage-800 dark:text-choco-200">{editing ? 'Edit FAQ' : 'New FAQ'}</h3>
          <div className="space-y-3">
            <input value={form.question} onChange={e => setForm(f=>({...f,question:e.target.value}))} placeholder="Question *" className="w-full px-4 py-3 rounded-xl border border-sage-200 dark:border-cocoa-600 bg-white dark:bg-cocoa-800 text-sm text-sage-800 dark:text-choco-200 focus:outline-none focus:ring-2 focus:ring-sage-400" />
            <textarea value={form.answer} onChange={e => setForm(f=>({...f,answer:e.target.value}))} placeholder="Answer *" rows={3} className="w-full px-4 py-3 rounded-xl border border-sage-200 dark:border-cocoa-600 bg-white dark:bg-cocoa-800 text-sm text-sage-800 dark:text-choco-200 focus:outline-none focus:ring-2 focus:ring-sage-400 resize-none" />
            <div className="flex gap-3">
              <button onClick={save} className="btn-primary flex items-center gap-2 py-2 px-5"><Save size={16} /> Save</button>
              <button onClick={() => setShowForm(false)} className="btn-secondary px-5">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {loading ? <Loader /> : faqs.length === 0 ? <EmptyState msg="No FAQs yet." /> : (
        <div className="space-y-3">
          {faqs.map(f => (
            <div key={f._id} className="card p-5 flex gap-4">
              <div className="flex-1">
                <p className="font-semibold text-sm text-sage-800 dark:text-choco-200">{f.question}</p>
                <p className="text-sm text-sage-500 dark:text-choco-400 mt-1">{f.answer}</p>
              </div>
              <div className="flex gap-1">
                <button onClick={() => { setEditing(f); setForm(f); setShowForm(true); }} className="p-1.5 rounded-lg hover:bg-sage-100 dark:hover:bg-cocoa-700 text-sage-600 dark:text-choco-400"><Edit size={15} /></button>
                <button onClick={() => del(f._id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-400"><Trash2 size={15} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Stats Tab ────────────────────────────────────────────────────────────────
function StatsTab() {
  const [form, setForm] = useState({ chocolatesMade:0, cakesDelivered:0, avgRating:0, happyCustomers:0 });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get('/stats').then(r => setForm(r.data.data || form)).catch(() => {});
  }, []);

  const save = async () => {
    setSaving(true);
    try { await api.put('/stats', form); toast.success('Stats updated!'); }
    catch { toast.error('Update failed'); }
    finally { setSaving(false); }
  };

  const fields = [
    { key:'chocolatesMade', label:'Chocolates Made', emoji:'🍫' },
    { key:'cakesDelivered', label:'Cakes Delivered', emoji:'🎂' },
    { key:'avgRating', label:'Average Rating (/5)', emoji:'⭐' },
    { key:'happyCustomers', label:'Happy Customers', emoji:'😊' },
  ];

  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-sage-800 dark:text-choco-200 mb-6">Business Stats</h2>
      <div className="card p-6 max-w-lg">
        <p className="text-sm text-sage-500 dark:text-choco-400 mb-5">These values power the animated counters on the homepage.</p>
        <div className="space-y-4">
          {fields.map(f => (
            <div key={f.key} className="flex items-center gap-4">
              <span className="text-2xl w-8">{f.emoji}</span>
              <div className="flex-1">
                <label className="text-xs font-semibold text-sage-600 dark:text-choco-400 mb-1 block">{f.label}</label>
                <input
                  type="number"
                  value={form[f.key]}
                  onChange={e => setForm(v=>({...v,[f.key]:e.target.value}))}
                  className="w-full px-4 py-2.5 rounded-xl border border-sage-200 dark:border-cocoa-600 bg-white dark:bg-cocoa-800 text-sage-800 dark:text-choco-200 focus:outline-none focus:ring-2 focus:ring-sage-400 text-sm"
                />
              </div>
            </div>
          ))}
        </div>
        <button onClick={save} disabled={saving} className="btn-primary mt-6 flex items-center gap-2">
          {saving ? <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> : <Save size={16} />}
          {saving ? 'Saving…' : 'Save Stats'}
        </button>
      </div>
    </div>
  );
}

// ─── Main Dashboard Page ───────────────────────────────────────────────────────
export default function AdminDashboard() {
  const { isAdmin, loading, logout } = useAdmin();
  const { dark, toggle } = useTheme();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!loading && !isAdmin) router.replace('/admin/login');
  }, [isAdmin, loading]);

  if (loading || !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center gradient-bg">
        <span className="w-10 h-10 border-2 border-sage-200 border-t-sage-500 dark:border-choco-700 dark:border-t-choco-400 rounded-full animate-spin" />
      </div>
    );
  }

  const tabComponents = {
    dashboard: DashboardTab,
    products: ProductsTab,
    gallery: GalleryTab,
    reviews: ReviewsTab,
    orders: OrdersTab,
    faqs: FAQsTab,
    stats: StatsTab,
  };
  const ActiveComponent = tabComponents[activeTab];

  return (
    <>
      <Head><title>Admin Dashboard — Prince Home Made Cakes</title></Head>
      <div className="min-h-screen flex bg-sage-50 dark:bg-cocoa-900">

        {/* Sidebar backdrop (mobile) */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-30 bg-black/50 md:hidden" onClick={() => setSidebarOpen(false)} />
        )}

        {/* Sidebar */}
        <aside className={`fixed md:sticky top-0 left-0 h-screen w-64 z-40 flex flex-col bg-white dark:bg-cocoa-800 border-r border-sage-100 dark:border-cocoa-700 shadow-lg transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
          {/* Logo */}
          <div className="p-6 border-b border-sage-100 dark:border-cocoa-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-display font-bold text-sage-800 dark:text-choco-200">🎂 Prince Admin</p>
                <p className="text-xs text-sage-500 dark:text-choco-400 mt-0.5">Dashboard</p>
              </div>
              <button className="md:hidden text-sage-500" onClick={() => setSidebarOpen(false)}><X size={20} /></button>
            </div>
          </div>

          {/* Nav links */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-1">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => { setActiveTab(tab.id); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === tab.id
                      ? 'bg-sage-500 dark:bg-choco-600 text-white shadow'
                      : 'text-sage-600 dark:text-choco-400 hover:bg-sage-50 dark:hover:bg-cocoa-700'
                  }`}
                >
                  <Icon size={18} /> {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Bottom actions */}
          <div className="p-4 border-t border-sage-100 dark:border-cocoa-700 space-y-2">
            <button onClick={toggle} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-sage-600 dark:text-choco-400 hover:bg-sage-50 dark:hover:bg-cocoa-700">
              {dark ? '☀️ Light Mode' : '🌙 Dark Mode'}
            </button>
            <a href="/" className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-sage-600 dark:text-choco-400 hover:bg-sage-50 dark:hover:bg-cocoa-700">
              🌐 View Website
            </a>
            <button onClick={() => { logout(); router.push('/'); }} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20">
              <LogOut size={18} /> Logout
            </button>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top bar */}
          <header className="sticky top-0 z-20 glass border-b border-sage-100 dark:border-cocoa-700 px-4 md:px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button className="md:hidden text-sage-600 dark:text-choco-400" onClick={() => setSidebarOpen(true)}>
                <Menu size={22} />
              </button>
              <h1 className="font-display font-bold text-sage-800 dark:text-choco-200 capitalize">
                {activeTab}
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden md:flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-sage-100 dark:bg-choco-900 text-sage-600 dark:text-choco-400">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Admin Active
              </span>
            </div>
          </header>

          <main className="flex-1 p-4 md:p-8 overflow-y-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.25 }}
              >
                <ActiveComponent />
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </>
  );
}
