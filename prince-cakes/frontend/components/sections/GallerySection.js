import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useDropzone } from 'react-dropzone';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import { useAdmin } from '../../context/AdminContext';
import api, { getImageUrl } from '../../lib/api';
import toast from 'react-hot-toast';
import { Upload, Trash2 } from 'lucide-react';

const CAKE_PLACEHOLDER = [
  'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=500&fit=crop',
  'https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1562440499-64c9a111f713?w=400&h=400&fit=crop',
];
const CHOCO_PLACEHOLDER = [
  'https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=400&h=500&fit=crop',
  'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop',
];

function UploadZone({ onUpload, category }) {
  const onDrop = useCallback(async (files) => {
    for (const file of files) {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('category', category);
      formData.append('caption', file.name.replace(/\.[^.]+$/, ''));
      try {
        await api.post('/gallery', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        toast.success('Image uploaded!');
        onUpload();
      } catch {
        toast.error('Upload failed');
      }
    }
  }, [category, onUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, accept: { 'image/*': [] }, multiple: true });

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-300 ${
        isDragActive
          ? 'border-sage-500 bg-sage-50 dark:border-choco-400 dark:bg-cocoa-800'
          : 'border-sage-300 dark:border-cocoa-600 hover:border-sage-500 dark:hover:border-choco-400'
      }`}
    >
      <input {...getInputProps()} />
      <Upload className="mx-auto mb-3 text-sage-400 dark:text-choco-500" size={32} />
      <p className="text-sage-600 dark:text-choco-400 font-semibold">
        {isDragActive ? 'Drop images here!' : 'Drag & drop or click to upload'}
      </p>
      <p className="text-xs text-sage-400 dark:text-choco-500 mt-1">JPG, PNG, WEBP up to 5MB</p>
    </div>
  );
}

export default function GallerySection() {
  const [items, setItems] = useState([]);
  const [activeTab, setActiveTab] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const [loading, setLoading] = useState(true);
  const { isAdmin } = useAdmin();
  const { ref, inView } = useInView({ triggerOnce: true });

  const fetchGallery = () => {
    api.get('/gallery').then(r => {
      setItems(r.data.data || []);
      setLoading(false);
    }).catch(() => setLoading(false));
  };

  useEffect(fetchGallery, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this image?')) return;
    await api.delete(`/gallery/${id}`);
    toast.success('Deleted');
    fetchGallery();
  };

  const filtered = activeTab === 'all' ? items : items.filter(i => i.category === activeTab);

  // Merge with placeholders if empty
  const displayItems = filtered.length ? filtered : [];

  const lightboxSlides = displayItems.map(item => ({
    src: getImageUrl(item.image),
    alt: item.caption,
  }));

  return (
    <section id="gallery" className="section-padding bg-sage-50 dark:bg-cocoa-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h2 className="section-heading">Sweet Gallery</h2>
          <p className="section-subheading">A feast for your eyes before your taste buds</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center gap-3 mb-8">
          {['all', 'cake', 'chocolate'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full text-sm font-semibold capitalize transition-all ${
                activeTab === tab
                  ? 'bg-sage-600 dark:bg-choco-600 text-white shadow-md'
                  : 'glass text-sage-600 dark:text-choco-400 hover:bg-sage-100 dark:hover:bg-cocoa-700'
              }`}
            >
              {tab === 'all' ? '✨ All' : tab === 'cake' ? '🎂 Cakes' : '🍫 Chocolates'}
            </button>
          ))}
        </div>

        {/* Admin Upload */}
        {isAdmin && (
          <div className="mb-8">
            <UploadZone onUpload={fetchGallery} category={activeTab === 'all' ? 'other' : activeTab} />
          </div>
        )}

        {/* Gallery Grid */}
        {loading ? (
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="mb-4 rounded-xl animate-pulse bg-sage-200 dark:bg-cocoa-700" style={{ height: `${150 + Math.random() * 100}px` }} />
            ))}
          </div>
        ) : displayItems.length === 0 ? (
          <div className="text-center py-20 text-sage-400 dark:text-choco-500">
            <span className="text-5xl">📷</span>
            <p className="mt-4 text-lg">Gallery coming soon! Check back after we upload our sweet creations.</p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="columns-2 md:columns-3 lg:columns-4 gap-4"
          >
            {displayItems.map((item, i) => (
              <motion.div
                key={item._id || i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: i * 0.05 }}
                className="mb-4 break-inside-avoid group relative overflow-hidden rounded-xl shadow-sm hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => setLightboxIndex(i)}
              >
                <img
                  src={getImageUrl(item.image)}
                  alt={item.caption || 'Gallery image'}
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  onError={e => { e.target.src = CAKE_PLACEHOLDER[i % 3]; }}
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                  {item.caption && (
                    <p className="text-white text-sm font-semibold px-3 text-center">{item.caption}</p>
                  )}
                  {isAdmin && (
                    <button
                      onClick={e => { e.stopPropagation(); handleDelete(item._id); }}
                      className="p-2 bg-red-500 rounded-full text-white hover:bg-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        <Lightbox
          open={lightboxIndex >= 0}
          index={lightboxIndex}
          close={() => setLightboxIndex(-1)}
          slides={lightboxSlides}
        />
      </div>
    </section>
  );
}
