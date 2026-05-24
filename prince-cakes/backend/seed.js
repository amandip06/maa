require('dotenv').config();
const mongoose = require('mongoose');
const { Product, FAQ, Stats, Review } = require('./models');

const products = [
  // Cakes
  { name: 'Classic Vanilla Dream', description: 'Fluffy vanilla sponge with whipped cream frosting and fresh berries', price: 650, category: 'cake', offerBadge: 'Bestseller', isBestSeller: true, isFeatured: true, tags: ['vanilla', 'classic'] },
  { name: 'Dark Chocolate Indulgence', description: 'Rich dark chocolate layers with ganache and chocolate curls', price: 850, category: 'cake', offerBadge: '10% OFF', discountPercent: 10, isSpotlight: true, tags: ['chocolate', 'premium'] },
  { name: 'Strawberry Bliss Cake', description: 'Fresh strawberry cake with cream cheese frosting', price: 750, category: 'cake', isFeatured: true, tags: ['strawberry', 'fruity'] },
  { name: 'Red Velvet Royale', description: 'Classic red velvet with cream cheese frosting and velvet crumbs', price: 900, category: 'cake', offerBadge: 'Premium', isBestSeller: true, isSpotlight: true, tags: ['red velvet', 'classic'] },
  { name: 'Mango Sunrise Cake', description: 'Seasonal mango sponge with mango mousse and fresh mango glaze', price: 800, category: 'cake', offerBadge: 'Seasonal', tags: ['mango', 'seasonal'] },
  { name: 'Wedding Tier Cake', description: '3-tier customizable wedding cake with fondant decorations', price: 3500, category: 'celebration', offerBadge: 'Custom', tags: ['wedding', 'tier', 'custom'] },
  // Chocolates
  { name: 'Assorted Truffle Box (12 pcs)', description: 'Handmade dark, milk and white chocolate truffles with fillings', price: 420, category: 'chocolate', offerBadge: 'Handmade', isFeatured: true, isBestSeller: true, tags: ['truffle', 'assorted'] },
  { name: 'Roasted Almond Bark', description: 'Premium dark chocolate bark loaded with roasted almonds', price: 280, category: 'chocolate', tags: ['almond', 'dark chocolate'] },
  { name: 'Hazelnut Praline Box (16 pcs)', description: 'Silky hazelnut praline filled milk chocolate bonbons', price: 560, category: 'chocolate', offerBadge: 'Premium', isSpotlight: true, tags: ['hazelnut', 'praline'] },
  { name: 'Gift Chocolate Hamper', description: 'Curated hamper with 6 varieties of handmade chocolates', price: 1200, category: 'chocolate', offerBadge: 'Gift Ready', isFeatured: true, tags: ['hamper', 'gift'] },
  // Custom
  { name: 'Custom Name Cake', description: 'Personalized cake with your name, message and design of choice', price: 950, category: 'custom', offerBadge: 'Personalized', isFeatured: true, tags: ['custom', 'name'] },
  { name: 'Photo Print Cake', description: 'Edible photo printed on premium sponge cake', price: 1100, category: 'custom', isSpotlight: true, tags: ['photo', 'custom'] },
  // Celebration
  { name: 'Birthday Explosion Cake', description: 'Fun smash cake with colorful buttercream and candy decorations', price: 700, category: 'celebration', offerBadge: '🎂 Birthday Special', isBestSeller: true, tags: ['birthday', 'fun'] },
  { name: 'Anniversary Elegance Cake', description: 'Two-tier floral decorated anniversary cake', price: 1800, category: 'celebration', offerBadge: 'Anniversary', tags: ['anniversary', 'elegant'] },
];

const faqs = [
  { question: 'How do I place an order?', answer: 'Contact us via WhatsApp or fill out the order enquiry form on our website. We will confirm availability and customization details with you.', sortOrder: 1 },
  { question: 'How far in advance should I order?', answer: 'We recommend placing orders at least 2-3 days in advance for standard cakes and 5-7 days for custom/tier cakes to ensure perfect preparation.', sortOrder: 2 },
  { question: 'Do you deliver?', answer: 'Yes! We offer home delivery within Haldia and nearby areas. Delivery charges depend on distance. Pickup is also available.', sortOrder: 3 },
  { question: 'Can I customize the flavor and design?', answer: 'Absolutely! We love custom orders. Share your idea via WhatsApp and our baker Arpita will bring your vision to life.', sortOrder: 4 },
  { question: 'What payment methods do you accept?', answer: 'We accept UPI (GPay, PhonePe, Paytm), bank transfer, and cash on delivery/pickup.', sortOrder: 5 },
  { question: 'Are your ingredients fresh and natural?', answer: 'Yes! We use only fresh, high-quality ingredients with no artificial preservatives. Every item is handmade with love.', sortOrder: 6 },
  { question: 'Do you offer bulk order discounts?', answer: 'Yes! Orders above ₹5000 get special discounts. Contact us for bulk/corporate order pricing.', sortOrder: 7 },
  { question: 'Are sugar-free options available?', answer: 'Yes, we can make sugar-free and eggless versions of most items on request.', sortOrder: 8 },
];

const reviews = [
  { customerName: 'Priya Sharma', rating: 5, message: 'The birthday cake was absolutely stunning! Arpita didi perfectly captured my daughter\'s Peppa Pig theme. Tasted heavenly too!', isApproved: true, isFeatured: true },
  { customerName: 'Rohit Banerjee', rating: 5, message: 'Ordered a custom chocolate box for gifting. The truffles were better than any store-bought chocolate. Will order again!', isApproved: true, isFeatured: true },
  { customerName: 'Sunita Ghosh', rating: 5, message: 'The red velvet cake for our anniversary was perfection. Creamy, moist, and so beautifully decorated. Highly recommend!', isApproved: true },
  { customerName: 'Amit Das', rating: 4, message: 'Very tasty cakes. Delivery was on time. The packaging was also very neat and premium.', isApproved: true },
  { customerName: 'Kavya Nair', rating: 5, message: 'Best homemade chocolates in Haldia! The hazelnut pralines are to die for. Super affordable too!', isApproved: true, isFeatured: true },
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');

  await Promise.all([
    Product.deleteMany({}),
    FAQ.deleteMany({}),
    Stats.deleteMany({}),
    Review.deleteMany({}),
  ]);

  await Product.insertMany(products);
  await FAQ.insertMany(faqs);
  await Stats.create({ chocolatesMade: 8500, cakesDelivered: 1500, avgRating: 4.9, happyCustomers: 1200 });
  await Review.insertMany(reviews);

  console.log('✅ Database seeded successfully!');
  process.exit(0);
}

seed().catch(err => {
  console.error('Seed error:', err);
  process.exit(1);
});
