const mongoose = require('mongoose');

// ─── Product ───────────────────────────────────────────────────────────────
const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, enum: ['cake', 'chocolate', 'custom', 'celebration'], required: true },
  image: { type: String, default: '' },
  offerBadge: { type: String, default: '' },
  discountPercent: { type: Number, default: 0 },
  isFeatured: { type: Boolean, default: false },
  isBestSeller: { type: Boolean, default: false },
  isSpotlight: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
  tags: [String],
  sortOrder: { type: Number, default: 0 },
}, { timestamps: true });

// ─── Gallery ───────────────────────────────────────────────────────────────
const gallerySchema = new mongoose.Schema({
  image: { type: String, required: true },
  caption: { type: String, default: '' },
  category: { type: String, enum: ['cake', 'chocolate', 'other'], default: 'other' },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

gallerySchema.index({ createdAt: -1 });

// ─── Review ────────────────────────────────────────────────────────────────
const reviewSchema = new mongoose.Schema({
  customerName: { type: String, required: true, trim: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  message: { type: String, required: true },
  isApproved: { type: Boolean, default: false },
  isFeatured: { type: Boolean, default: false },
}, { timestamps: true });

reviewSchema.index({ createdAt: -1 });

// ─── Order Enquiry ─────────────────────────────────────────────────────────
const orderSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  phone: { type: String, required: true },
  whatsapp: { type: String },
  occasionType: { type: String, required: true },
  deliveryDate: { type: Date },
  orderDetails: { type: String, required: true },
  status: { type: String, enum: ['new', 'contacted', 'confirmed', 'delivered', 'cancelled'], default: 'new' },
  adminNote: { type: String, default: '' },
}, { timestamps: true });

// ─── FAQ ───────────────────────────────────────────────────────────────────
const faqSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true },
  isActive: { type: Boolean, default: true },
  sortOrder: { type: Number, default: 0 },
}, { timestamps: true });

// ─── Stats ─────────────────────────────────────────────────────────────────
const statsSchema = new mongoose.Schema({
  chocolatesMade: { type: Number, default: 5000 },
  cakesDelivered: { type: Number, default: 1200 },
  avgRating: { type: Number, default: 4.9 },
  happyCustomers: { type: Number, default: 800 },
}, { timestamps: true });

// ─── Site Settings ─────────────────────────────────────────────────────────
const settingsSchema = new mongoose.Schema({
  key: { type: String, unique: true, required: true },
  value: mongoose.Schema.Types.Mixed,
}, { timestamps: true });

module.exports = {
  Product: mongoose.model('Product', productSchema),
  Gallery: mongoose.model('Gallery', gallerySchema),
  Review: mongoose.model('Review', reviewSchema),
  Order: mongoose.model('Order', orderSchema),
  FAQ: mongoose.model('FAQ', faqSchema),
  Stats: mongoose.model('Stats', statsSchema),
  Settings: mongoose.model('Settings', settingsSchema),
};
